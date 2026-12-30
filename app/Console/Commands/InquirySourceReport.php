<?php

namespace App\Console\Commands;

use App\Models\Contact;
use Illuminate\Console\Command;

/** Aggregates already-received contact forms. No contact detail is selected. */
class InquirySourceReport extends Command
{
    protected $signature = 'inquiries:sources {--days=30 : Number of calendar days, including today (1–366)} {--json : Output aggregate JSON}';

    protected $description = 'Count received website inquiries by voluntary referral-source category';

    private const SOURCES = [
        'Google Search' => 'google_search',
        'Google AI Overview / AI Mode' => 'google_ai',
        'ChatGPT' => 'chatgpt',
        'Other AI assistant' => 'other_ai',
        'Bing / Other Search Engine' => 'other_search',
        'GitHub' => 'github',
        'LinkedIn' => 'linkedin',
        'Facebook' => 'facebook',
        'Instagram' => 'instagram',
        'WhatsApp' => 'whatsapp',
        'Fiverr' => 'fiverr',
        'Referral from a Client' => 'client_referral',
        'Other' => 'other',
    ];

    public function handle(): int
    {
        $rawDays = $this->option('days');
        if (! is_string($rawDays) || ! preg_match('/^[1-9][0-9]{0,2}$/D', $rawDays) || (int) $rawDays > 366) {
            $this->error('Days must be an integer from 1 to 366.');

            return self::INVALID;
        }

        $days = (int) $rawDays;
        $today = now()->startOfDay();
        $start = $today->copy()->subDays($days - 1);
        $end = $today->copy()->addDay();

        // FormController appends the validated source as the last line of the saved
        // message. Match only known fixed suffixes; unknown values remain unclassified.
        // SQL aggregates results before returning them; no name, email, message, or
        // other contact attributes are read into the command.
        $when = [];
        $bindings = [];
        foreach (self::SOURCES as $label => $key) {
            $when[] = 'WHEN message LIKE ? THEN ?';
            $bindings[] = "%\nReferral source: {$label}";
            $bindings[] = $key;
        }
        $case = 'CASE '.implode(' ', $when).' ELSE ? END';
        $bindings[] = 'unspecified';

        $counts = array_fill_keys([...array_values(self::SOURCES), 'unspecified'], 0);
        $rows = Contact::query()
            ->where('created_at', '>=', $start)
            ->where('created_at', '<', $end)
            ->selectRaw("{$case} AS attribution, COUNT(*) AS total", $bindings)
            ->groupBy('attribution')
            ->toBase()
            ->get();

        foreach ($rows as $row) {
            if (array_key_exists($row->attribution, $counts)) {
                $counts[$row->attribution] = (int) $row->total;
            }
        }

        $report = [
            'period_start' => $start->toDateString(),
            'period_end' => $today->toDateString(),
            'timezone' => config('app.timezone'),
            'received_inquiries' => array_sum($counts),
            'search_self_reported' => $counts['google_search'] + $counts['google_ai'] + $counts['other_search'],
            'ai_self_reported' => $counts['google_ai'] + $counts['chatgpt'] + $counts['other_ai'],
            'by_source' => $counts,
            'limitations' => 'Self-reported source only; inquiry records, not unique people or sales. Search/AI subtotals overlap for Google AI. Direct offsite messages are not counted.',
        ];

        if ($this->option('json')) {
            $this->line(json_encode($report, JSON_THROW_ON_ERROR | JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES));
        } else {
            $this->info("Received website inquiries, {$report['period_start']} through {$report['period_end']} ({$report['timezone']}): {$report['received_inquiries']}");
            $this->table(['Self-reported source', 'Inquiries'], array_map(
                static fn (string $key, int $count) => [$key, $count],
                array_keys($counts), array_values($counts)));
            $this->line("Search: {$report['search_self_reported']}; AI: {$report['ai_self_reported']}");
            $this->line($report['limitations']);
        }

        return self::SUCCESS;
    }
}

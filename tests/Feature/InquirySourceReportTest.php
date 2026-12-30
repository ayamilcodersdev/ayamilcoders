<?php

namespace Tests\Feature;

use App\Models\Contact;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Artisan;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class InquirySourceReportTest extends TestCase
{
    use RefreshDatabase;

    public function test_accepted_contact_forms_are_counted_by_source_without_private_details(): void
    {
        Mail::fake();
        $this->travelTo(now()->setDate(2026, 12, 30)->setTime(10, 0));
        $payload = [
            'name' => 'Synthetic Example', 'email' => 'synthetic@example.test',
            'service' => 'Web Development', 'message' => 'Synthetic inquiry detail not for reports.',
        ];

        foreach (['Google Search', 'Google AI Overview / AI Mode', 'ChatGPT', 'Other AI assistant', 'Bing / Other Search Engine'] as $source) {
            $this->postJson('/api/contact', $payload + ['source' => $source, 'timeline' => 'Next month'])->assertCreated();
        }
        $this->postJson('/api/contact', $payload + ['source' => 'GitHub'])->assertCreated();
        // Another IP avoids the production six-per-minute limit without disabling it.
        $this->withServerVariables(['REMOTE_ADDR' => '203.0.113.17'])->postJson('/api/contact', $payload)->assertCreated();
        $this->postJson('/api/contact', $payload + ['source' => 'An arbitrary source not in the allowlist'])->assertCreated();
        $this->postJson('/api/contact', ['source' => 'Google Search'])->assertUnprocessable();

        $outside = Contact::create($payload);
        $outside->forceFill(['created_at' => now()->subDays(30)])->save();
        $future = Contact::create($payload);
        $future->forceFill(['created_at' => now()->addDay()])->save();

        $this->assertSame(0, Artisan::call('inquiries:sources', ['--days' => '30', '--json' => true]));
        $json = Artisan::output();
        $report = json_decode($json, true, flags: JSON_THROW_ON_ERROR);
        $this->assertSame(8, $report['received_inquiries']);
        $this->assertSame(3, $report['search_self_reported']);
        $this->assertSame(3, $report['ai_self_reported']);
        $this->assertSame(1, $report['by_source']['github']);
        $this->assertSame(2, $report['by_source']['unspecified']);
        $this->assertSame('2026-12-01', $report['period_start']);
        $this->assertSame('2026-12-30', $report['period_end']);
        $this->assertStringNotContainsString('synthetic@example.test', $json);
        $this->assertStringNotContainsString('Synthetic inquiry detail', $json);
        $this->assertStringNotContainsString('An arbitrary source', $json);
    }

    public function test_report_rejects_unbounded_days_and_returns_zero_for_empty_dataset(): void
    {
        $this->artisan('inquiries:sources', ['--days' => '367'])->assertExitCode(2);
        $this->artisan('inquiries:sources', ['--days' => '0'])->assertExitCode(2);
        $this->artisan('inquiries:sources', ['--days' => '1.5'])->assertExitCode(2);
        $this->assertSame(0, Artisan::call('inquiries:sources', ['--days' => '1', '--json' => true]));
        $report = json_decode(Artisan::output(), true, flags: JSON_THROW_ON_ERROR);
        $this->assertSame(0, $report['received_inquiries']);
        $this->assertSame(0, array_sum($report['by_source']));
    }
}

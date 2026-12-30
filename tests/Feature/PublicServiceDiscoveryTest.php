<?php

namespace Tests\Feature;

use App\Support\PublicSeo;
use App\Support\ServiceCatalogue;
use Illuminate\Http\Request;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicServiceDiscoveryTest extends TestCase
{
    public function test_every_public_page_has_direct_html_and_canonical(): void
    {
        $this->withoutVite();
        foreach (PublicSeo::pages() as $path => $page) {
            $response = $this->get($path);
            $response->assertOk()->assertSee('id="ayamil-resource-fallback"', false)
                ->assertSee('href="'.PublicSeo::ORIGIN.$path.'"', false);
            $this->assertSame(1, preg_match_all('/<h1[ >]/', $response->getContent()), $path);
            $this->assertFalse($response->headers->has('X-Robots-Tag'), $path);
        }
        $this->assertCount(count(PublicSeo::pages()), array_unique(array_column(PublicSeo::pages(), 'title')));
    }

    public function test_service_pages_are_linked_and_have_consistent_metadata(): void
    {
        $this->withoutVite();
        foreach (ServiceCatalogue::all() as $path => $service) {
            $response = $this->get($path);
            $response->assertOk()->assertSee($service['heading'])
                ->assertSee($service['capabilities'][0][0])
                ->assertInertia(fn (Assert $page) => $page->component('ServiceDetail')
                    ->where('service.heading', $service['heading'])
                    ->where('publicSeo.canonical', PublicSeo::ORIGIN.$path));
            $graph = PublicSeo::forRequest(Request::create($path))['graph']['@graph'];
            $this->assertSame('Service', $graph[2]['@type']);
            $this->assertSame(PublicSeo::ORIGIN.$path, $graph[2]['url']);
            $this->get('/sitemap.xml')->assertOk()->assertSee(PublicSeo::ORIGIN.$path);
            $this->get('/services')->assertSee('href="'.$path.'"', false);
        }
        $this->get('/services/not-a-service')->assertNotFound();
    }

    public function test_buyer_intent_and_engineering_evidence_are_visible_without_javascript(): void
    {
        $this->withoutVite();
        $buyerIntents = [
            '/services/web-development' => ['How much does website development cost in Pakistan?', 'commissioned project or endorsement'],
            '/services/ai-development' => ['Can you automate customer support or PDF and document processing?', 'Choose retrieval before retraining'],
            '/services/blockchain-development' => ['Can you develop and test a Solidity smart contract before mainnet?', 'wallet software'],
            '/services/cybersecurity' => ['What can an authorized website security review cover?', 'Configuration integrity without exposing values'],
            '/services/bug-fixing' => ['Can you fix a Laravel or PHP HTTP 500 error?', 'Can you maintain my existing PHP or Laravel website?'],
        ];
        foreach (ServiceCatalogue::all() as $path => $service) {
            $response = $this->get($path)->assertOk();
            $html = $response->getContent();
            $this->assertSame(1, preg_match('/<main id="ayamil-resource-fallback"[^>]*>(.*?)<\/main>/s', $html, $matches));
            $main = html_entity_decode($matches[1], ENT_QUOTES | ENT_HTML5, 'UTF-8');
            foreach ($buyerIntents[$path] as $text) {
                $this->assertStringContainsString($text, $main, $path);
            }
            foreach ($service['questions'] as [$question, $answer]) {
                $this->assertStringContainsString($question, $main, $path);
                $this->assertStringContainsString($answer, $main, $path);
            }
            if (isset($service['evidence'])) {
                $this->assertStringContainsString($service['evidence']['heading'], $main, $path);
                foreach ($service['evidence']['paragraphs'] as $paragraph) {
                    $this->assertStringContainsString($paragraph, $main, $path);
                }
                foreach ($service['evidence']['links'] as [$label, $href]) {
                    $this->assertStringContainsString('<a href="'.$href.'">'.$label.'</a>', $main, $path);
                }
                $response->assertInertia(fn (Assert $page) => $page->component('ServiceDetail')->where('service.evidence', $service['evidence'])->etc());
            }
        }
    }

    public function test_private_routes_are_not_listed_in_sitemap(): void
    {
        $this->get('/sitemap.xml')->assertOk()->assertDontSee('/login')->assertDontSee('/dashboard');
    }
}

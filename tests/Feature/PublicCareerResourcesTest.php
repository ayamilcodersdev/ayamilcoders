<?php

namespace Tests\Feature;

use App\Support\PublicSeo;
use Illuminate\Http\Request;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicCareerResourcesTest extends TestCase
{
    public function test_public_resource_pages_have_canonical_and_indexable_metadata(): void
    {
        $this->withoutVite();
        foreach (['/careers' => 'Careers', '/niva-ai' => 'NivaAi', '/github' => 'Github', '/ayamil-defense' => 'AyamilDefense'] as $path => $component) {
            $response = $this->get($path);
            $response->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component($component)
                    ->where('publicSeo.canonical', PublicSeo::ORIGIN.$path)
                    ->where('publicSeo.path', $path)
                    ->where('publicSeo.robots', 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1'));
            $this->assertFalse($response->headers->has('X-Robots-Tag'));
        }
    }

    public function test_internship_alias_keeps_careers_canonical(): void
    {
        $this->get('/internship')->assertRedirect('/careers')->assertStatus(301);
    }

    public function test_sitemap_lists_new_resources(): void
    {
        $this->get('/sitemap.xml')->assertOk()
            ->assertSee('https://ayamilcoders.com/careers')
            ->assertSee('https://ayamilcoders.com/niva-ai')
            ->assertSee('https://ayamilcoders.com/github')
            ->assertSee('https://ayamilcoders.com/ayamil-defense');
    }

    public function test_legacy_careers_endpoint_closes_all_paid_applications(): void
    {
        $this->postJson('/api/careers/apply', ['role' => 'Full-Stack Web Developer'])
            ->assertStatus(410)
            ->assertJson(['success' => false, 'internship_url' => 'https://intern.ayamilcoders.com/']);
        $this->postJson('/api/careers/apply', ['role' => 'General Application'])->assertStatus(410);
    }

    public function test_internship_schema_is_educational_not_a_job_posting(): void
    {
        $seo = PublicSeo::forRequest(Request::create('/careers'));
        $this->assertSame('EducationalOccupationalProgram', $seo['graph']['@graph'][2]['@type']);
        $this->assertSame('https://intern.ayamilcoders.com/', $seo['graph']['@graph'][2]['url']);
        $this->assertStringNotContainsString('JobPosting', json_encode($seo['graph']));
    }
}

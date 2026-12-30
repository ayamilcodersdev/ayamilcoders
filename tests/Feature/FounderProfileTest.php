<?php

namespace Tests\Feature;

use App\Support\FounderProfile;
use App\Support\PublicSeo;
use Illuminate\Http\Request;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class FounderProfileTest extends TestCase
{
    public function test_canonical_profile_has_matching_visible_html_and_inertia_content(): void
    {
        $this->withoutVite();
        $profile = FounderProfile::data();
        $response = $this->get(FounderProfile::PATH)->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('Founder')
                ->where('profile.name', FounderProfile::NAME)
                ->where('profile.role', FounderProfile::ROLE)
                ->where('profile.socials', FounderProfile::socials())
                ->where('profile.biography', $profile['biography'])
                ->where('publicSeo.canonical', PublicSeo::ORIGIN.FounderProfile::PATH)
                ->where('publicSeo.image', PublicSeo::ORIGIN.FounderProfile::SHARE_IMAGE));
        $html = $response->getContent();
        $this->assertSame(1, preg_match('/<main id="ayamil-resource-fallback"[^>]*>(.*?)<\/main>/s', $html, $matches));
        $visible = html_entity_decode($matches[1], ENT_QUOTES | ENT_HTML5, 'UTF-8');
        $this->assertSame(1, substr_count($visible, '<h1>'));
        $this->assertStringContainsString('<h1>Muhammad Muzamil</h1>', $visible);
        foreach ([$profile['intro'], ...$profile['biography']] as $paragraph) $this->assertStringContainsString($paragraph, $visible);
        foreach ($profile['questions'] as $item) {
            $this->assertStringContainsString($item['question'], $visible);
            $this->assertStringContainsString($item['answer'], $visible);
        }
        foreach ([...$profile['socials'], ...$profile['focus'], ...$profile['evidence']] as $item) {
            $this->assertStringContainsString('href="'.$item['url'].'"', $visible);
        }
        $this->assertStringContainsString('alt="'.FounderProfile::IMAGE_ALT.'"', $visible);
        $response->assertSee('content="profile"', false)
            ->assertSee('content="'.PublicSeo::ORIGIN.FounderProfile::SHARE_IMAGE.'"', false)
            ->assertSee('property="og:image:width" content="1200"', false)
            ->assertSee('property="og:image:height" content="1200"', false)
            ->assertDontSee('2005-10-21')->assertDontSee('October 21, 2005')->assertDontSee('600+')->assertDontSee('Matric certificate');
    }

    public function test_one_profile_identity_and_public_person_graph(): void
    {
        $seo = PublicSeo::forRequest(Request::create(FounderProfile::PATH));
        [$page, $breadcrumbs, $person, $image] = $seo['graph']['@graph'];
        $this->assertSame('ProfilePage', $page['@type']);
        $this->assertSame(FounderProfile::personId(), $page['mainEntity']['@id']);
        $this->assertSame(FounderProfile::personId(), $page['about']['@id']);
        $this->assertSame('Person', $person['@type']);
        $this->assertSame(['@id' => FounderProfile::imageId()], $page['primaryImageOfPage']);
        $this->assertSame($page['primaryImageOfPage'], $person['image']);
        $this->assertSame('ImageObject', $image['@type']);
        $this->assertSame(FounderProfile::imageId(), $image['@id']);
        $this->assertSame(PublicSeo::ORIGIN.FounderProfile::PORTRAIT, $image['contentUrl']);
        $this->assertSame('image/webp', $image['encodingFormat']);
        $this->assertSame(960, $image['width']);
        $this->assertSame(960, $image['height']);
        $this->assertSame(FounderProfile::personId(), $person['@id']);
        $this->assertSame(FounderProfile::ROLE, $person['jobTitle']);
        $this->assertSame(PublicSeo::ORIGIN.'/#organization', $person['worksFor']['@id']);
        $this->assertSame(array_column(FounderProfile::socials(), 'url'), $person['sameAs']);
        foreach (['birthDate','birthPlace','homeLocation','address','telephone','email','alternateName','interactionStatistic'] as $private) $this->assertArrayNotHasKey($private, $person);
        $this->assertSame([1,2,3], array_column($breadcrumbs['itemListElement'], 'position'));
        $this->assertSame(PublicSeo::ORIGIN.'/about', $breadcrumbs['itemListElement'][1]['item']);
        $this->assertSame(['@id' => FounderProfile::personId()], PublicSeo::organizationGraph()['@graph'][1]['founder']);
    }

    public function test_legacy_founder_urls_redirect_and_sitemap_is_unique(): void
    {
        foreach (['/founder','/about/muhammad-muzamil'] as $legacy) $this->get($legacy)->assertStatus(301)->assertRedirect(FounderProfile::PATH);
        $sitemap = $this->get('/sitemap.xml')->assertOk()->getContent();
        $this->assertSame(1, substr_count($sitemap, '<loc>'.PublicSeo::ORIGIN.FounderProfile::PATH.'</loc>'));
        $this->assertStringNotContainsString('<loc>'.PublicSeo::ORIGIN.'/founder</loc>', $sitemap);
        $this->assertStringNotContainsString('<loc>'.PublicSeo::ORIGIN.'/about/muhammad-muzamil</loc>', $sitemap);
        $this->assertStringContainsString('xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"', $sitemap);
        $this->assertSame(1, substr_count($sitemap, '<image:loc>'.PublicSeo::ORIGIN.FounderProfile::PORTRAIT.'</image:loc>'));
        $this->assertArrayNotHasKey('/founder', PublicSeo::pages());
        $this->assertCount(26, PublicSeo::pages());
        $this->withoutVite();
        foreach (['/','/about','/top-it-company-sadiqabad'] as $path) $this->get($path)->assertOk()->assertSee('href="'.FounderProfile::PATH.'"', false);
    }

    public function test_optimized_public_portrait_dimensions(): void
    {
        foreach ([FounderProfile::SMALL_PORTRAIT => 480, FounderProfile::PORTRAIT => 960, FounderProfile::SHARE_IMAGE => 1200] as $file => $size) {
            $path = public_path(ltrim($file, '/'));
            $this->assertFileExists($path);
            [$width, $height] = getimagesize($path);
            $this->assertSame($size, $width);
            $this->assertSame($size, $height);
            $this->assertLessThan(150000, filesize($path));
        }
    }
}

<?php

namespace App\Http\Controllers;

use App\Support\PublicSeo;
use App\Support\FounderProfile;

class SitemapController extends Controller
{
    public function index()
    {
        // Google largely ignores sitemap priority and changefreq. Dates here
        // refer to known content revisions, not today's request timestamp.
        $lastmod = [
            '/' => '2026-12-30',
            '/about' => '2026-12-30',
            '/services' => '2026-12-30',
            '/solutions' => '2026-12-30',
            '/top-it-company-sadiqabad' => '2026-12-30',
            '/best-software-house-pakistan' => '2026-12-30',
            '/benefits' => '2026-07-27',
            '/careers' => '2026-12-30',
            '/niva-ai' => '2026-12-30',
            '/github' => '2026-12-30',
            '/ayamil-defense' => '2026-12-30',
            '/contact' => '2025-01-01',
            '/ceo' => '2026-10-13',
            \App\Support\FounderProfile::PATH => '2026-12-30',
            '/company-registration' => '2026-09-24',
            '/updates' => '2026-12-30',
            '/privacy-policy' => '2026-12-30',
            '/terms' => '2025-01-01',
            '/refund-policy' => '2025-01-01',
            '/cookie-policy' => '2025-01-01',
            '/disclaimer' => '2025-01-01',
        ];

        $pages = [];
        foreach (PublicSeo::pages() as $path => $details) {
            $pages[] = [
                'loc' => PublicSeo::ORIGIN.($path === '/' ? '/' : $path),
                'image' => $path === FounderProfile::PATH ? PublicSeo::ORIGIN.FounderProfile::PORTRAIT : null,
                'lastmod' => $lastmod[$path] ?? (isset(\App\Support\ServiceCatalogue::all()[$path]) ? '2026-12-30' : null),
            ];
        }
        return response()->view('sitemap', compact('pages'))
            ->header('Content-Type', 'application/xml; charset=UTF-8');
    }
}

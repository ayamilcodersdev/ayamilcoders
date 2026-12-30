<?php

namespace App\Support;

use Illuminate\Http\Request;

/** Central, factual public-page SEO catalogue. No request-derived canonicals. */
final class PublicSeo
{
    public const ORIGIN = 'https://ayamilcoders.com';

    public static function pages(): array
    {
        return [
            '/' => ['title' => 'Ayamil Coders | Web Development, AI Automation & Software Engineering', 'description' => 'Software house in Sadiqabad, Pakistan: custom websites, web apps, AI development and automation, blockchain, defensive software security and bug fixing.', 'label' => 'Home'],
            '/about' => ['title' => 'About Ayamil Coders | Our Story & Leadership', 'description' => 'Discover the story behind Ayamil Coders, from a shared vision in 2022 to its July 21, 2023 launch. Meet the CEO, the Hidden Partner, and our team.', 'label' => 'About Us'],
            '/services' => ['title' => 'Software Development Services | Ayamil Coders', 'description' => 'Explore web development, AI automation and LLM integration, blockchain, defensive cybersecurity and bug fixing from Ayamil Coders in Pakistan.', 'label' => 'Services'],
            '/solutions' => ['title' => 'Business Technology Solutions | Ayamil Coders', 'description' => 'Explore website bug fixing, search visibility, custom development, and practical software solutions built around business needs.', 'label' => 'Solutions'],
            '/top-it-company-sadiqabad' => ['title' => 'IT Company in Sadiqabad, Punjab | Ayamil Coders', 'description' => 'Looking for a software house or web developer in Sadiqabad, Rahim Yar Khan? Explore custom websites, AI automation, blockchain and software maintenance.', 'label' => 'IT Company in Sadiqabad'],
            '/best-software-house-pakistan' => ['title' => 'Software House in Pakistan | Ayamil Coders', 'description' => 'Explore Ayamil Coders, a Pakistan-based software company offering custom web applications, blockchain development, AI integrations, and bug fixes.', 'label' => 'Software House in Pakistan'],
            '/benefits' => ['title' => 'Why Work With Ayamil Coders | Client Benefits', 'description' => 'Understand the working approach, support, communication and technical services offered by Ayamil Coders for custom software projects.', 'label' => 'Client Benefits'],
            '/careers' => ['title' => 'Ayamil Coders Internship Program | Free Remote Internship in Pakistan', 'description' => 'Official Ayamil Coders unpaid remote internship program in Sadiqabad, Pakistan. No application, training or certificate fee. Read eligibility, learning tracks and apply through the internship portal.', 'label' => 'Internship Program'],
            '/niva-ai' => ['title' => 'Niva AI | Official AI Assistant of Ayamil Coders', 'description' => 'Discover Niva AI, the AI assistant of Ayamil Coders. Find the official Niva website, internship portal resources and public profile links.', 'label' => 'Niva AI'],
            '/github' => ['title' => 'Ayamil Developers on GitHub | Official Ayamil Coders Profile', 'description' => 'Meet Ayamil Developers, the official GitHub developer account of Ayamil Coders. Verify the account identity and visit its public profile.', 'label' => 'Ayamil Developers on GitHub'],
            '/ayamil-defense' => ['title' => 'Ayamil Defense | Defensive Software Engineering & GitHub Tools', 'description' => 'Ayamil Defense is an Ayamil Coders initiative for authorized local offline defensive software audits, dependency policy, inventory and backup integrity; explore public repositories and FAQs.', 'label' => 'Ayamil Defense'],
            '/contact' => ['title' => 'Contact Ayamil Coders | Software Project Inquiries', 'description' => 'Contact Ayamil Coders to discuss custom websites, Laravel and React development, blockchain projects, AI integration or bug fixing.', 'label' => 'Contact'],
            '/ceo' => ['title' => 'The Hidden Partner | CEO of Ayamil Coders', 'description' => 'Meet the Hidden Partner, Chief Executive Officer of Ayamil Coders. She suggested the Ayamil name; the company launched on her birthday, July 21, 2023.', 'label' => 'CEO — The Hidden Partner'],
            FounderProfile::PATH => ['title' => FounderProfile::TITLE, 'description' => FounderProfile::DESCRIPTION, 'label' => FounderProfile::NAME, 'type' => 'profile', 'image' => self::ORIGIN.FounderProfile::SHARE_IMAGE, 'imageAlt' => FounderProfile::IMAGE_ALT, 'imageWidth' => 1200, 'imageHeight' => 1200, 'twitterCard' => 'summary'],
            '/company-registration' => ['title' => 'Company Registration & Verification | Ayamil Coders', 'description' => 'Review the public company-registration information for AYAMIL CODERS (SMC-PRIVATE) LIMITED and available verification details.', 'label' => 'Company Registration'],
            '/updates' => ['title' => 'Development Updates & Changelog | Ayamil Coders', 'description' => 'Explore Ayamil Coders development updates from October 2025 through December 2026: verified live website releases, public project milestones, and transparent repository records.', 'label' => 'Updates & Changelog'],
            '/privacy-policy' => ['title' => 'Privacy Policy | Ayamil Coders', 'description' => 'Read how Ayamil Coders handles personal information, contact details, privacy requests and related website data.', 'label' => 'Privacy Policy'],
            '/terms' => ['title' => 'Terms and Conditions | Ayamil Coders', 'description' => 'Read the terms and conditions governing Ayamil Coders website use and software development engagements.', 'label' => 'Terms and Conditions'],
            '/refund-policy' => ['title' => 'Refund Policy | Ayamil Coders', 'description' => 'Review Ayamil Coders refund and project-payment terms, including relevant conditions and support channels.', 'label' => 'Refund Policy'],
            '/cookie-policy' => ['title' => 'Cookie Policy | Ayamil Coders', 'description' => 'Learn how Ayamil Coders uses cookies and related website technologies, and how visitor preferences can be managed.', 'label' => 'Cookie Policy'],
            ...array_map(fn (array $service) => array_intersect_key($service, array_flip(['title', 'description', 'label'])), ServiceCatalogue::all()),
            '/disclaimer' => ['title' => 'Disclaimer | Ayamil Coders', 'description' => 'Read important scope, responsibility and informational disclaimers for Ayamil Coders content and services.', 'label' => 'Disclaimer'],
        ];
    }

    public static function forRequest(Request $request): ?array
    {
        $path = '/'.trim($request->path(), '/');
        if ($path === '//') $path = '/';
        $page = self::pages()[$path] ?? null;
        if ($page === null) return null;
        $seo = [
            ...$page,
            'canonical' => self::ORIGIN.($path === '/' ? '/' : $path),
            'path' => $path,
            'robots' => 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1',
        ];
        return [...$seo, 'graph' => self::pageGraph($seo)];
    }

    /** Is the request an authenticated or utility page, rather than a public document? */
    public static function privatePath(Request $request): bool
    {
        if (self::forRequest($request) !== null) return false;
        return true;
    }

    public static function organizationGraph(): array
    {
        $id = self::ORIGIN.'/#organization';
        return [
            '@context' => 'https://schema.org',
            '@graph' => [
                ['@type' => 'WebSite', '@id' => self::ORIGIN.'/#website', 'url' => self::ORIGIN.'/', 'name' => 'Ayamil Coders', 'inLanguage' => 'en', 'publisher' => ['@id' => $id]],
                [
                    '@type' => ['Organization', 'ProfessionalService'], '@id' => $id,
                    'name' => 'Ayamil Coders', 'legalName' => 'AYAMIL CODERS (SMC-PRIVATE) LIMITED',
                    'url' => self::ORIGIN.'/',
                    'logo' => self::ORIGIN.'/logo/ac-512.png',
                    'foundingDate' => '2023-07-21',
                    'employee' => [['@type' => 'Person', 'name' => 'Hidden Partner', 'jobTitle' => 'Chief Executive Officer', 'url' => self::ORIGIN.'/ceo']],
                    'founder' => ['@id' => FounderProfile::personId()],
                    'address' => ['@type' => 'PostalAddress', 'addressLocality' => 'Sadiqabad', 'addressRegion' => 'Punjab', 'addressCountry' => 'PK'],
                    'areaServed' => ['@type' => 'Place', 'name' => 'Worldwide'],
                    'availableLanguage' => ['English', 'Urdu'],
                    'email' => 'info@ayamilcoders.com',
                    'telephone' => '+92-312-759-2672',
                    'sameAs' => ['https://www.facebook.com/ayamilcoders', 'https://www.linkedin.com/company/ayamilcoders', 'https://www.instagram.com/ayamilcoders', 'https://github.com/ayamilcodersdev'],
                    'knowsAbout' => ['Web Development','Laravel','React','Bug Fixing','Blockchain Development','Smart Contracts','AI Integrations','LLM Integration','AI Automation','Defensive Software Security','Software Quality Assurance'],
                    'subjectOf' => [
                        ['@id' => self::ORIGIN.'/careers#webpage'],
                        ['@id' => self::ORIGIN.'/niva-ai#webpage'],
                        ['@id' => self::ORIGIN.'/github#webpage'],
                        ['@id' => self::ORIGIN.'/ayamil-defense#webpage'],
                        ['@id' => self::ORIGIN.FounderProfile::PATH.'#webpage'],
                    ],
                    'hasOfferCatalog' => ['@type' => 'OfferCatalog', 'name' => 'Software Development Services', 'itemListElement' => [
                        ['@type' => 'OfferCatalog', 'name' => 'Custom Web Development', 'url' => self::ORIGIN.'/services/web-development'],
                        ['@type' => 'OfferCatalog', 'name' => 'Bug Fixing & Maintenance', 'url' => self::ORIGIN.'/services/bug-fixing'],
                        ['@type' => 'OfferCatalog', 'name' => 'Blockchain Development', 'url' => self::ORIGIN.'/services/blockchain-development'],
                        ['@type' => 'OfferCatalog', 'name' => 'AI Development & Automation', 'url' => self::ORIGIN.'/services/ai-development'],
                        ['@type' => 'OfferCatalog', 'name' => 'Defensive Software Security', 'url' => self::ORIGIN.'/services/cybersecurity'],
                    ]],
                ],
            ],
        ];
    }

    public static function pageGraph(array $seo): array
    {
        $items = [
            ['@type' => 'ListItem', 'position' => 1, 'name' => 'Home', 'item' => self::ORIGIN.'/'],
        ];
        if ($seo['path'] !== '/') {
            if ($seo['path'] === FounderProfile::PATH) {
                $items[] = ['@type' => 'ListItem', 'position' => 2, 'name' => 'About Us', 'item' => self::ORIGIN.'/about'];
            }
            $items[] = ['@type' => 'ListItem', 'position' => count($items) + 1, 'name' => $seo['label'], 'item' => $seo['canonical']];
        }
        $page = ['@type' => 'WebPage', '@id' => $seo['canonical'].'#webpage', 'url' => $seo['canonical'], 'name' => $seo['title'], 'description' => $seo['description'], 'inLanguage' => 'en', 'isPartOf' => ['@id' => self::ORIGIN.'/#website'], 'about' => ['@id' => self::ORIGIN.'/#organization']];
        if ($seo['path'] === FounderProfile::PATH) {
            $page['@type'] = 'ProfilePage';
            $page['about'] = ['@id' => FounderProfile::personId()];
            $page['dateModified'] = '2026-12-30';
            $page['primaryImageOfPage'] = ['@id' => FounderProfile::imageId()];
        }
        $entity = match ($seo['path']) {
            FounderProfile::PATH => FounderProfile::personGraph(),
            '/careers' => [
                '@type' => 'EducationalOccupationalProgram', '@id' => self::ORIGIN.'/careers#program',
                'name' => 'Ayamil Coders Internship Program', 'url' => 'https://intern.ayamilcoders.com/',
                'description' => 'Unpaid remote learning program, typically one to three months. No fees for application, registration, training or certificate. Independent learner projects only.',
                'provider' => ['@id' => self::ORIGIN.'/#organization'],
                'educationalProgramMode' => 'online',
            ],
            '/niva-ai' => [
                '@type' => 'SoftwareApplication', '@id' => self::ORIGIN.'/niva-ai#assistant',
                'name' => 'Niva AI', 'url' => 'https://niva.ayamilcoders.com/',
                'description' => 'The AI assistant of Ayamil Coders.', 'applicationCategory' => 'BusinessApplication',
                'image' => [self::ORIGIN.'/images/niva-main-portrait.webp', self::ORIGIN.'/images/niva-at-work.webp', self::ORIGIN.'/images/niva-guidance.webp'],
                'publisher' => ['@id' => self::ORIGIN.'/#organization'],
                'sameAs' => ['https://www.instagram.com/ayamilniva'],
            ],
            '/github' => [
                '@type' => 'ProfilePage', '@id' => self::ORIGIN.'/github#developer-profile',
                'name' => 'Ayamil Developers official GitHub profile', 'url' => 'https://github.com/ayamilcodersdev',
                'description' => 'The official public developer profile associated with Ayamil Coders.',
                'mainEntity' => ['@id' => self::ORIGIN.'/#organization'],
            ],
            '/ayamil-defense' => [
                '@type' => 'Project', '@id' => self::ORIGIN.'/ayamil-defense#initiative',
                'name' => 'Ayamil Defense', 'url' => 'https://github.com/ayamil-defense',
                'description' => 'Ayamil Coders defensive software engineering initiative. Public repositories for authorized local evidence review.',
                'parentOrganization' => ['@id' => self::ORIGIN.'/#organization'],
            ],
            default => null,
        };
        $service = ServiceCatalogue::all()[$seo['path']] ?? null;
        if ($service !== null) {
            $entity = ['@type' => 'Service', '@id' => $seo['canonical'].'#service', 'name' => $service['label'], 'serviceType' => $service['label'], 'description' => $service['description'], 'url' => $seo['canonical'], 'provider' => ['@id' => self::ORIGIN.'/#organization'], 'areaServed' => ['@type' => 'Place', 'name' => 'Worldwide']];
        }
        if ($entity !== null) {
            $page['mainEntity'] = ['@id' => $entity['@id']];
        }
        $graph = [$page, ['@type' => 'BreadcrumbList', '@id' => $seo['canonical'].'#breadcrumb', 'itemListElement' => $items]];
        if ($entity !== null) {
            $graph[] = $entity;
        }
        if ($seo['path'] === FounderProfile::PATH) {
            $graph[] = FounderProfile::imageGraph();
        }
        return ['@context' => 'https://schema.org', '@graph' => $graph];
    }
}

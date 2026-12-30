<?php

namespace App\Support;

/** Single public identity record, shared by Laravel HTML, React and schema. */
final class FounderProfile
{
    public const PATH = '/muhammad-muzamil';
    public const NAME = 'Muhammad Muzamil';
    public const ROLE = 'Founder & Lead Developer';
    public const TITLE = 'Muhammad Muzamil | Founder & Lead Developer, Ayamil Coders';
    public const DESCRIPTION = 'Muhammad Muzamil is the founder and lead developer of Ayamil Coders, a software company based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan. Explore his biography, professional focus and official profiles.';
    public const PORTRAIT = '/images/muhammad-muzamil-960.webp';
    public const SMALL_PORTRAIT = '/images/muhammad-muzamil-480.webp';
    public const SHARE_IMAGE = '/images/muhammad-muzamil-profile.jpg';
    public const IMAGE_ALT = 'Muhammad Muzamil, founder of Ayamil Coders, wearing the company’s blue shirt';

    public static function socials(): array
    {
        return [
            ['name' => 'LinkedIn', 'url' => 'https://www.linkedin.com/in/muzamil516/'],
            ['name' => 'Instagram', 'url' => 'https://www.instagram.com/muzamil_516/'],
            ['name' => 'Facebook', 'url' => 'https://www.facebook.com/people/Muhammad-Muzamil/100047523542599/'],
        ];
    }

    public static function data(): array
    {
        return [
            'name' => self::NAME,
            'role' => self::ROLE,
            'company' => 'Ayamil Coders',
            'location' => 'Sadiqabad, Rahim Yar Khan, Punjab, Pakistan',
            'intro' => 'Muhammad Muzamil is the founder and lead developer of Ayamil Coders, a remote-first software company that began in Sadiqabad, Punjab, Pakistan, on July 21, 2023. His background in independent web development shaped the company’s approach to building practical, maintainable software.',
            'image' => self::PORTRAIT,
            'smallImage' => self::SMALL_PORTRAIT,
            'imageAlt' => self::IMAGE_ALT,
            'socials' => self::socials(),
            'biography' => [
                'Muhammad Muzamil’s professional journey began with independent study and practical development. Learning HTML and CSS through hands-on experimentation led him toward web programming and freelance software work.',
                'On July 21, 2023, his independent development practice became Ayamil Coders in Sadiqabad, Rahim Yar Khan district, Punjab. The company adopted a remote-first approach, connecting local engineering work with clients who need software solutions beyond a single city.',
                'As founder and lead developer, Muhammad Muzamil represents Ayamil Coders publicly and helps guide its software development direction. His published company biography describes a hands-on interest in technical architecture, development, testing and delivery. The company’s public engineering resources provide a way to explore its work, without implying that every project was individually authored by its founder.',
            ],
            'focus' => [
                ['name' => 'Web & software development', 'description' => 'Ayamil Coders develops responsive websites, full-stack applications, APIs and software maintenance solutions. Its public web concepts demonstrate approaches to interface design and practical visitor workflows.', 'url' => '/services/web-development', 'link' => 'Explore web development'],
                ['name' => 'AI integration & automation', 'description' => 'The company works on AI-assisted applications, custom assistants, document-aware retrieval and business workflow automation, with evaluation and access boundaries defined by project requirements.', 'url' => '/services/ai-development', 'link' => 'Explore AI development'],
                ['name' => 'Defensive software security', 'description' => 'Ayamil Defense is the company’s public defensive engineering initiative, publishing scoped software evidence-review utilities for authorized use. Its public repositories document implementation limits and test cases.', 'url' => '/ayamil-defense', 'link' => 'Explore Ayamil Defense'],
                ['name' => 'Blockchain & practical consulting', 'description' => 'The company also scopes Solidity, Web3, wallet integrations and test environments. Engagements involve software requirements, implementation and technical review; they are not investment advice or guarantees.', 'url' => '/services/blockchain-development', 'link' => 'Explore blockchain development'],
            ],
            'approach' => [
                ['name' => 'Understand the problem', 'description' => 'Define requirements, constraints and the needs of the people who will use the software before choosing the architecture.'],
                ['name' => 'Build with care', 'description' => 'Prioritize maintainable code, accessible interfaces, defensive engineering and manageable deployment.'],
                ['name' => 'Verify the result', 'description' => 'Use representative tests, acceptance criteria and documented limitations to guide delivery and ongoing improvements.'],
            ],
            'evidence' => [
                ['name' => 'Meet the Founder: Muhammad Muzamil — The Programmer Who Built Ayamil Coders', 'description' => 'Ayamil Coders’ published founder article on LinkedIn provides company-reported background on his development journey and the company’s formation.', 'url' => 'https://www.linkedin.com/pulse/meet-founder-muhammad-muzamil-programmer-who-built-ayamil-oahmf'],
                ['name' => 'Company biography and leadership', 'description' => 'Read Ayamil Coders’ history, leadership and public founder context.', 'url' => '/about'],
                ['name' => 'Company registration', 'description' => 'Review the published information for AYAMIL CODERS (SMC-PRIVATE) LIMITED.', 'url' => '/company-registration'],
                ['name' => 'Ayamil Developers profile', 'description' => 'The company’s public GitHub identity and links to its development activity.', 'url' => '/github'],
                ['name' => 'Independent website concepts', 'description' => 'Browse the company portfolio of independent, clearly labeled web concepts; not claimed client commissions.', 'url' => 'https://ayamilcodersdev.github.io/website_portfolio/'],
                ['name' => 'Ayamil Defense engineering', 'description' => 'Explore documented defensive software tools and their intended scopes.', 'url' => '/ayamil-defense'],
                ['name' => 'Company engineering services', 'description' => 'Explore web development, AI automation, blockchain, defensive security and bug fixing.', 'url' => '/services'],
            ],
            'questions' => [
                ['question' => 'Who is Muhammad Muzamil?', 'answer' => 'Muhammad Muzamil is the founder and lead developer of Ayamil Coders, a software development company based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan. This is his official professional profile on the company website.'],
                ['question' => 'Which company did Muhammad Muzamil found?', 'answer' => 'He founded Ayamil Coders, which began on July 21, 2023, in Sadiqabad. The company’s published legal entity is AYAMIL CODERS (SMC-PRIVATE) LIMITED.'],
                ['question' => 'What kind of development does Muhammad Muzamil lead?', 'answer' => 'His professional background includes independent web and software development. As founder and lead developer, he guides Ayamil Coders’ software development direction; the company’s services include web applications, AI integration and automation, blockchain development, defensive software security and bug fixing.'],
                ['question' => 'Where is Ayamil Coders based?', 'answer' => 'Ayamil Coders is based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan, with a remote-first software delivery approach.'],
                ['question' => 'How can I contact Muhammad Muzamil professionally?', 'answer' => 'The approved personal social profiles are linked on this page. For software-project inquiries, use the official Ayamil Coders contact page to describe your requirements.'],
            ],
        ];
    }

    public static function personId(): string
    {
        return PublicSeo::ORIGIN.self::PATH.'#person';
    }

    public static function imageId(): string
    {
        return PublicSeo::ORIGIN.self::PATH.'#portrait';
    }

    public static function imageGraph(): array
    {
        $url = PublicSeo::ORIGIN.self::PORTRAIT;
        return [
            '@type' => 'ImageObject', '@id' => self::imageId(),
            'url' => $url, 'contentUrl' => $url, 'encodingFormat' => 'image/webp',
            'width' => 960, 'height' => 960, 'caption' => self::IMAGE_ALT,
        ];
    }

    public static function personGraph(): array
    {
        $url = PublicSeo::ORIGIN.self::PATH;
        return [
            '@type' => 'Person', '@id' => self::personId(),
            'name' => self::NAME, 'jobTitle' => self::ROLE,
            'description' => self::DESCRIPTION, 'url' => $url,
            'image' => ['@id' => self::imageId()],
            'mainEntityOfPage' => ['@id' => $url.'#webpage'],
            'worksFor' => ['@id' => PublicSeo::ORIGIN.'/#organization'],
            'knowsAbout' => ['Software development', 'Web development', 'Full-stack software development'],
            'sameAs' => array_column(self::socials(), 'url'),
        ];
    }
}

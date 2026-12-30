{{-- Visible first-response content when Inertia SSR is unavailable. The React
     page contains the same facts and official links; the shell removes this
     sibling once the real page mounts. It also remains available without JS. --}}
@if(isset($seoBootstrap) && !app(\Inertia\Ssr\SsrState::class)->dispatch())
        <main id="ayamil-resource-fallback" style="max-width:60rem;margin:2rem auto;padding:clamp(1rem,4vw,3rem);line-height:1.7;color:var(--txt,#fff);background:var(--bg,#060d1a)">
            <nav aria-label="Official public resources">
                <a href="/">Ayamil Coders Home</a> · <a href="/careers">Internship Program</a> · <a href="/niva-ai">Niva AI</a> · <a href="/github">GitHub</a> · <a href="/ayamil-defense">Ayamil Defense</a>
            </nav>
            @php($serviceDetail = \App\Support\ServiceCatalogue::all()[$seoBootstrap['path']] ?? null)
            @if($serviceDetail)
                <article>
                    <h1>{{ $serviceDetail['heading'] }}</h1>
                    <p>{{ $serviceDetail['intro'] }}</p>
                    <h2>What we can help with</h2>
                    @foreach($serviceDetail['capabilities'] as [$heading, $description])
                        <h3>{{ $heading }}</h3><p>{{ $description }}</p>
                    @endforeach
                    <h2>Example engagement deliverables</h2>
                    <ul>@foreach($serviceDetail['deliverables'] as $deliverable)<li>{{ $deliverable }}</li>@endforeach</ul>
                    @if(isset($serviceDetail['evidence']))
                        <section aria-labelledby="engineering-evidence-heading">
                            <p>{{ $serviceDetail['evidence']['label'] }}</p>
                            <h2 id="engineering-evidence-heading">{{ $serviceDetail['evidence']['heading'] }}</h2>
                            @foreach($serviceDetail['evidence']['paragraphs'] as $paragraph)<p>{{ $paragraph }}</p>@endforeach
                            <ul>@foreach($serviceDetail['evidence']['links'] as [$label, $href])<li><a href="{{ $href }}">{{ $label }}</a></li>@endforeach</ul>
                        </section>
                    @endif
                    <h2>Questions to ask before starting</h2>
                    @foreach($serviceDetail['questions'] as [$question, $answer])
                        <h3>{{ $question }}</h3><p>{{ $answer }}</p>
                    @endforeach
                    <p>Based in <a href="/top-it-company-sadiqabad">Sadiqabad, Rahim Yar Khan, Punjab</a>. <a href="/contact">Discuss your project</a>.</p>
                </article>
            @else
            @switch($seoBootstrap['path'])
                @case('/')
                    <h1>Ayamil Coders – Custom software engineering</h1>
                    <p>Ayamil Coders is a registered, remote-first software company founded on July 21, 2023, based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan. We offer custom websites and web applications, blockchain development, AI-powered applications and integration, and bug fixing. We work with businesses in Pakistan and internationally.</p>
                    <p>Explore our <a href="/services">software development services</a>, <a href="/solutions">business technology solutions</a>, public <a href="/company-registration">company registration</a>, <a href="/muhammad-muzamil">Muhammad Muzamil’s founder profile</a> and <a href="/contact">contact page</a>.</p>
                    @break
                @case('/services')
                    <h1>Software development services</h1>
                    <p>Ayamil Coders builds tailored websites, backend applications and APIs, AI integrations and automation, blockchain and smart contracts, and helps diagnose and fix issues in existing applications. Defensive software security review supports authorized maintenance and reproducible local evidence review.</p>
                    @break
                @case('/solutions')
                    <h1>Business technology solutions</h1>
                    <p>Ayamil Coders helps with software defects, custom features and integrations, and search discoverability. Our SEO approach focuses on accurate content, accessible pages, crawlable links, titles, canonical URLs and structured data. No search or AI-answer placement is guaranteed.</p>
                    <p><a href="/services">Review engineering services</a> or <a href="/contact">describe your issue</a>.</p>
                    @break
                @case('/top-it-company-sadiqabad')
                    <h1>Software house and IT company in Sadiqabad</h1>
                    <p>Ayamil Coders is based in Sadiqabad, Rahim Yar Khan district, Punjab, Pakistan. Local and remote businesses can discuss custom web development, Laravel and React applications, business workflow automation and AI integrations, blockchain development, and software debugging. The company is remote-first; location is not a barrier to an engagement.</p>
                    <p>To compare providers, check relevant work, scope, testing, communication and maintenance terms. Meet <a href="/muhammad-muzamil">Muhammad Muzamil, the founder and lead developer</a>, or <a href="/contact">contact Ayamil Coders</a> for a scope-based inquiry.</p>
                    @break
                @case('/best-software-house-pakistan')
                    <h1>Software development company in Pakistan</h1>
                    <p>Ayamil Coders is a Pakistan-based software house with remote delivery, focusing on web applications, AI development, blockchain and bug fixing. Compare providers on relevant technical expertise, clear requirements, test evidence and support terms. No single ranking identifies the best company for every project.</p>
                    @break
                @case('/about')
                    <h1>About Ayamil Coders</h1>
                    <p>Founded by Muhammad Muzamil on July 21, 2023 in Sadiqabad, Punjab, Ayamil Coders provides software development services through a remote-first model. The company's public leadership profiles identify its founder and the CEO known as the Hidden Partner, whose personal identity is private.</p>
                    <p><a href="/muhammad-muzamil">Muhammad Muzamil — Founder and Lead Developer</a> · <a href="/ceo">CEO</a> · <a href="/company-registration">Registration details</a> · <a href="/updates">Development updates</a>.</p>
                    @break
                @case('/benefits')
                    <h1>Working with Ayamil Coders</h1>
                    <p>Discuss project scope, delivery expectations, communication, testing and support before commissioning software. The company reviews requirements and agrees commercial terms up front; specific timelines and support terms depend on the agreement.</p>
                    @break
                @case('/contact')
                    <h1>Contact Ayamil Coders</h1>
                    <p>For a software project inquiry, share your goal, required features, target timeline and any relevant public project links. Contact <a href="mailto:info@ayamilcoders.com">info@ayamilcoders.com</a> or <a href="https://wa.me/923127592672">WhatsApp +92 312 759 2672</a>. Internships use the <a href="https://intern.ayamilcoders.com/">official internship portal</a>.</p>
                    @break
                @case('/ceo')
                    <h1>The Hidden Partner – Chief Executive Officer</h1>
                    <p>The Hidden Partner is the public professional title of Ayamil Coders' CEO. Her personal identity remains private. She suggested the Ayamil name; the company launched on July 21, 2023.</p>
                    @break
                @case(\App\Support\FounderProfile::PATH)
                    @php($profile = \App\Support\FounderProfile::data())
                    <article aria-label="Muhammad Muzamil professional profile">
                        <nav aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/about">About Us</a> / <span aria-current="page">{{ $profile['name'] }}</span></nav>
                        <h1>{{ $profile['name'] }}</h1>
                        <p><strong>{{ $profile['role'] }} · {{ $profile['company'] }}</strong> · {{ $profile['location'] }}</p>
                        <figure style="max-width:480px;margin:1rem 0"><img src="{{ $profile['image'] }}" srcset="{{ $profile['smallImage'] }} 480w, {{ $profile['image'] }} 960w" sizes="(max-width: 560px) calc(100vw - 48px), (max-width: 800px) 520px, 500px" alt="{{ $profile['imageAlt'] }}" width="960" height="960" fetchpriority="high" decoding="async" style="display:block;width:100%;height:auto;border-radius:12px"><figcaption>{{ $profile['name'] }} · Ayamil Coders founder portrait</figcaption></figure>
                        <p>{{ $profile['intro'] }}</p><p>Company established <time datetime="2023-07-21">July 21, 2023</time>.</p>
                        <h2>From independent developer to founder.</h2>
                        <p>This profile identifies Muhammad Muzamil of Ayamil Coders in Sadiqabad, Pakistan, through his role, company and approved public profiles.</p>
                        @foreach($profile['biography'] as $paragraph)<p>{{ $paragraph }}</p>@endforeach
                        <h2>Software built around real requirements.</h2>
                        <p>Explore the engineering disciplines and publicly documented resources associated with Ayamil Coders. These are company services and initiatives, not claims of individual authorship or guaranteed project outcomes.</p>
                        @foreach($profile['focus'] as $item)<h3>{{ $item['name'] }}</h3><p>{{ $item['description'] }} <a href="{{ $item['url'] }}">{{ $item['link'] }}</a></p>@endforeach
                        <h2>A practical development philosophy.</h2>
                        <p>The company’s published development approach emphasizes clearly defined scope, engineering quality and evidence-led delivery.</p>
                        @foreach($profile['approach'] as $item)<h3>{{ $item['name'] }}</h3><p>{{ $item['description'] }}</p>@endforeach
                        <h2>Explore company records and engineering work.</h2>
                        <p>Use the official company resources and documented public initiatives to understand the professional context of this founder profile.</p>
                        @foreach($profile['evidence'] as $item)<h3><a href="{{ $item['url'] }}">{{ $item['name'] }}</a></h3><p>{{ $item['description'] }}</p>@endforeach
                        <h2>Frequently asked questions.</h2>
                        @foreach($profile['questions'] as $item)<h3>{{ $item['question'] }}</h3><p>{{ $item['answer'] }}</p>@endforeach
                        <h2>Connect with Muhammad Muzamil.</h2><p>Follow the approved personal social profiles below. For software and technology project inquiries, <a href="/contact">contact Ayamil Coders</a> through the company’s official channels.</p>
                        <ul>@foreach($profile['socials'] as $social)<li><a href="{{ $social['url'] }}" rel="me">{{ $profile['name'] }} on {{ $social['name'] }}</a></li>@endforeach</ul>
                    </article>
                    @break
                @case('/company-registration')
                    <h1>Company registration and verification</h1>
                    <p>Legal entity: AYAMIL CODERS (SMC-PRIVATE) LIMITED. Based in Pakistan. The company registration page provides published verification details; use the official records for independent confirmation.</p>
                    @break
                @case('/updates')
                    <h1>Development updates and changelog</h1>
                    <p>Public records include company website releases and engineering milestones from October 2025 to December 2026. Verified December 30 changes cover the internship program information, Niva AI, public developer identity and Ayamil Defense. The full changelog is available on this page when JavaScript loads.</p>
                    @break
                @default
                    <h1>{{ $seoBootstrap['label'] }}</h1>
                    <p>{{ $seoBootstrap['description'] }}</p>
                    <p>The full policy text is available on this page when JavaScript loads. For questions, <a href="/contact">contact Ayamil Coders</a>.</p>
                    @break
                @case('/careers')
                    <h1>Ayamil Coders Internship Program</h1>
                    <p>Ayamil Coders, a software company based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan, offers an unpaid remote internship program. The agreed term is generally one to three months. There are no application, registration, training or certificate fees.</p>
                    <p>Learning tracks include website development, UI/UX, AI, data science, AI algorithms and blockchain. Basic knowledge and a laptop are required. Learners complete independent personal projects, not unpaid company or client work. Certificates are available after meeting the agreed term and requirements. Participants need a laptop and internet connection, learn independently and use the official portal for assignments, reviews, leave requests and progress.</p>
                    <p>Paid vacancies and paid internships are currently closed. For unpaid internship availability, terms and applications, visit the <a href="https://intern.ayamilcoders.com/">official Ayamil Coders Internship Portal</a>.</p>
                    @break
                @case('/niva-ai')
                    <h1>Niva AI – Ayamil Coders AI assistant</h1>
                    <figure style="max-width:360px;margin:1rem 0"><picture><source media="(max-width: 639px)" srcset="/images/niva-main-portrait-640.webp 640w, /images/niva-main-portrait.webp 1122w" sizes="calc(100vw - 90px)"><img src="/images/niva-main-portrait.webp" alt="Niva AI, fictional visual identity of Ayamil Coders" width="1122" height="1402" fetchpriority="high" decoding="async" style="display:block;width:100%;height:auto;border-radius:14px"></picture><figcaption>AI-generated brand portrait · Niva AI</figcaption></figure>
                    <p>Niva is Ayamil Coders' AI assistant, not a human employee. Niva helps explain company information and support relevant information workflows. Official decisions remain subject to the appropriate company process. Niva has an illustrative AI-generated visual identity, not a real employee. Check current terms and official decisions using the company website and relevant portal.</p>
                    <h2>Technology and information</h2><p>Niva helps explain technology and company information, organize relevant questions and identify the next appropriate public resource.</p>
                    <figure style="max-width:360px;margin:1rem 0"><picture><source media="(max-width: 639px)" srcset="/images/niva-at-work-640.webp 640w, /images/niva-at-work.webp 1122w" sizes="calc(100vw - 90px)"><img src="/images/niva-at-work.webp" alt="AI-generated representation of Niva reviewing information at a laptop" width="1122" height="1402" loading="lazy" fetchpriority="low" decoding="async" style="display:block;width:100%;height:auto"></picture><figcaption>Focused work · AI-generated visual identity</figcaption></figure>
                    <h2>Communication and guidance</h2><p>Niva helps visitors understand company services, published internship information and official channels; formal decisions remain with the authorized company process.</p>
                    <figure style="max-width:360px;margin:1rem 0"><picture><source media="(max-width: 639px)" srcset="/images/niva-guidance-640.webp 640w, /images/niva-guidance.webp 1122w" sizes="calc(100vw - 90px)"><img src="/images/niva-guidance.webp" alt="AI-generated representation of Niva in a professional conversation" width="1122" height="1402" loading="lazy" fetchpriority="low" decoding="async" style="display:block;width:100%;height:auto"></picture><figcaption>Friendly guidance · AI-generated visual identity</figcaption></figure>
                    <ul>
                        <li><a href="https://niva.ayamilcoders.com/">Official Niva AI website</a></li>
                        <li><a href="https://intern.ayamilcoders.com/niva-ai/">Official internship portal Niva profile</a></li>
                        <li><a href="https://www.instagram.com/ayamilniva/">Ayamil Niva on Instagram</a></li>
                    </ul>
                    @break
                @case('/github')
                    <h1>Ayamil Developers on GitHub</h1>
                    <p>Ayamil Developers is the official public developer identity of Ayamil Coders. The exact account handle is <a href="https://github.com/ayamilcodersdev">ayamilcodersdev on GitHub</a>.</p>
                    <p>Use the direct link to explore the public account profile and development activity, and verify the official identity. The account is separate from Ayamil Defense and does not represent confidential client work. Business inquiries should use the <a href="/contact">official company contact page</a>.</p>
                    @break
                @case('/ayamil-defense')
                    <h1>Ayamil Defense – Defensive software engineering</h1>
                    <p>Ayamil Defense is an Ayamil Coders initiative publishing software utilities for authorized local evidence inspection, not unauthorized scans, exploitation, or security certification. Explore the <a href="https://github.com/ayamil-defense">official GitHub organization</a>. These utilities support reproducible review of approved release records and trusted backup baselines. Reports identify evidence for investigation, not automatic fixes or security guarantees.</p>
                    <ul>
                        <li><a href="https://github.com/ayamil-defense/python-dependency-lock-audit">Python Dependency Lock Audit</a></li>
                        <li><a href="https://github.com/ayamil-defense/sbom-inventory-diff">SBOM Inventory Diff</a></li>
                        <li><a href="https://github.com/ayamil-defense/backup-integrity-verifier">Backup Integrity Verifier</a></li>
                        <li><a href="https://github.com/ayamil-defense/workflow-policy-audit">Workflow Policy Audit</a></li>
                        <li><a href="https://github.com/ayamil-defense/oci-container-reference-audit">OCI Container Reference Audit</a></li>
                        <li><a href="https://github.com/ayamil-defense/json-config-drift-audit">JSON Config Drift Audit</a></li>
                    </ul>
                    @break
            @endswitch
            @endif
            <h2>Explore official engineering and company resources</h2>
            <ul>
                @foreach(\App\Support\ServiceCatalogue::all() as $path => $service)
                    <li><a href="{{ $path }}">{{ $service['label'] }}</a></li>
                @endforeach
                <li><a href="/services">All services</a></li><li><a href="/top-it-company-sadiqabad">IT services in Sadiqabad</a></li><li><a href="/contact">Contact</a></li>
            </ul>
        </main>
@endif

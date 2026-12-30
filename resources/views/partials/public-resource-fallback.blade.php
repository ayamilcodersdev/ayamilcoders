{{-- Visible first-response content when Inertia SSR is unavailable. The React
     page contains the same facts and official links; the shell removes this
     sibling once the real page mounts. It also remains available without JS. --}}
@if(in_array($seoBootstrap['path'] ?? '', ['/careers', '/niva-ai', '/github', '/ayamil-defense'], true) && !app(\Inertia\Ssr\SsrState::class)->dispatch())
        <main id="ayamil-resource-fallback" style="max-width:60rem;margin:2rem auto;padding:clamp(1rem,4vw,3rem);line-height:1.7;color:var(--txt,#fff);background:var(--bg,#060d1a)">
            <nav aria-label="Official public resources">
                <a href="/">Ayamil Coders Home</a> · <a href="/careers">Internship Program</a> · <a href="/niva-ai">Niva AI</a> · <a href="/github">GitHub</a> · <a href="/ayamil-defense">Ayamil Defense</a>
            </nav>
            @switch($seoBootstrap['path'])
                @case('/careers')
                    <h1>Ayamil Coders Internship Program</h1>
                    <p>Ayamil Coders, a software company based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan, offers an unpaid remote internship program. The agreed term is generally one to three months. There are no application, registration, training or certificate fees.</p>
                    <p>Learning tracks include website development, UI/UX, AI, data science, AI algorithms and blockchain. Basic knowledge and a laptop are required. Learners complete independent personal projects, not unpaid company or client work. Certificates are available after meeting the agreed term and requirements. Participants need a laptop and internet connection, learn independently and use the official portal for assignments, reviews, leave requests and progress.</p>
                    <p>Paid vacancies and paid internships are currently closed. For unpaid internship availability, terms and applications, visit the <a href="https://intern.ayamilcoders.com/">official Ayamil Coders Internship Portal</a>.</p>
                    @break
                @case('/niva-ai')
                    <h1>Niva AI – Ayamil Coders AI assistant</h1>
                    <figure style="max-width:360px;margin:1rem 0"><img src="/images/niva-main-portrait.webp" alt="Niva AI, fictional visual identity of Ayamil Coders" width="1122" height="1402" style="display:block;width:100%;height:auto;border-radius:14px"><figcaption>AI-generated brand portrait · Niva AI</figcaption></figure>
                    <p>Niva is Ayamil Coders' AI assistant, not a human employee. Niva helps explain company information and support relevant information workflows. Official decisions remain subject to the appropriate company process. Niva has an illustrative AI-generated visual identity, not a real employee. Check current terms and official decisions using the company website and relevant portal.</p>
                    <h2>Technology and information</h2><p>Niva helps explain technology and company information, organize relevant questions and identify the next appropriate public resource.</p>
                    <figure style="max-width:360px;margin:1rem 0"><img src="/images/niva-at-work.webp" alt="AI-generated representation of Niva reviewing information at a laptop" width="1122" height="1402" loading="lazy" style="display:block;width:100%;height:auto"><figcaption>Focused work · AI-generated visual identity</figcaption></figure>
                    <h2>Communication and guidance</h2><p>Niva helps visitors understand company services, published internship information and official channels; formal decisions remain with the authorized company process.</p>
                    <figure style="max-width:360px;margin:1rem 0"><img src="/images/niva-guidance.webp" alt="AI-generated representation of Niva in a professional conversation" width="1122" height="1402" loading="lazy" style="display:block;width:100%;height:auto"><figcaption>Friendly guidance · AI-generated visual identity</figcaption></figure>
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
        </main>
@endif

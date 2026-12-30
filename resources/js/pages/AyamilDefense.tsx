import { Link } from '@inertiajs/react';
import SEO from '@/components/SEO';
const ORG = 'https://github.com/ayamil-defense';
const projects = [
    ['python-dependency-lock-audit','Python Dependency Lock Audit','Dependency policy','Compare declared Python dependency constraints against fixed local pins. Review missing pins, versions outside supported ranges, duplicate names and missing hash declarations.','Does not install packages, resolve dependencies or query vulnerability databases.'],
    ['sbom-inventory-diff','SBOM Inventory Diff','Release evidence','Compare CycloneDX JSON inventories to inspect additions, removals, version changes and optional declaration-level drift before a release.','Does not establish artifact authenticity, provenance or safety.'],
    ['backup-integrity-verifier','Backup Integrity Verifier','Recovery evidence','Create a trusted local file inventory and verify later backup or restore contents against recorded sizes and SHA-256 digests.','Does not establish the trustworthiness of the original baseline.'],
    ['workflow-policy-audit','Workflow Policy Audit','Automation configuration','Review literal GitHub Actions workflow settings in authorized local files, including declared permissions, action references, time budgets and selected job settings.','Does not execute workflows, load referenced actions or access credential stores.'],
    ['oci-container-reference-audit','OCI Container Reference Audit','Container references','Inspect declared container-image reference syntax and digest-pin policy in a selected local JSON inventory.','Does not pull images, query registries, run containers or verify image contents.'],
    ['json-config-drift-audit','JSON Config Drift Audit','Configuration structure','Compare two local JSON files for added, removed or type-changed paths without exposing scalar values in reports.','Does not compare scalar values, validate a schema or discover secrets.'],
] as const;
const faqs = [
    ['What is Ayamil Defense?', 'Ayamil Defense is an Ayamil Coders defensive software engineering initiative with public Python utilities for inspecting software inventory, configuration and integrity evidence. It is not presented as a separate registered company.'],
    ['Who are these tools for?', 'Developers, maintainers, release reviewers and backup operators needing focused checks on files they own or have permission to review. Each README explains supported input formats and limitations.'],
    ['Can I use the tools against someone else’s infrastructure?', 'The scope is authorized local evidence inspection, not probing external infrastructure. Only use inputs and systems you own or have explicit permission to review. The tools are not intrusion or exploitation tools.'],
    ['Do the utilities require internet access?', 'The listed utilities are designed for local offline operation without downloading or executing components under review. Obtaining the source initially may require GitHub; check each repository’s setup requirements.'],
    ['How do I start a review?', 'Choose the relevant utility, read its README and operating guide, and try the synthetic examples first. Use a trusted baseline and authorized local copy of candidate evidence.'],
    ['Does a passing result guarantee security?', 'No. A result is limited to implemented checks, declared evidence and inputs. It is not compliance certification, proof of absence of vulnerabilities, or assurance of trustworthiness.'],
    ['Can reports contain confidential information?', 'Yes. Depending on the tool and mode, reports can include local paths, component names or configuration key names. Review before sharing and use counts-only or summary-only modes where supported.'],
    ['Where are the source code and updates?', 'The public Ayamil Defense GitHub organization links to the repositories, where current source, usage, examples and available change history can be reviewed. Follow the applicable repository license and terms.'],
] as const;
const stages = [
    ['Select the evidence','Choose the file, inventory or backup in your authorized review scope.'],
    ['Run the relevant utility','Read instructions; start with synthetic examples and equivalent inputs.'],
    ['Interpret the report','Treat differences or incomplete evidence as review signals, not automatic conclusions.'],
    ['Decide with context','Reconcile findings with approved build records, security policy and a trusted baseline.'],
] as const;
export default function AyamilDefense() {
    return <>
        <SEO title="Ayamil Defense | Defensive Security Engineering" description="Explore Ayamil Defense, the defensive security engineering initiative of Ayamil Coders, and public GitHub utilities for reviewing authorized local software and configuration evidence." url="https://ayamilcoders.com/ayamil-defense" schema={{ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://ayamilcoders.com/ayamil-defense#faq', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }}/>
        <style>{`
            .ad-page{color:var(--txt);overflow:hidden}.ad-page *{min-width:0}
            .ad-page .ad-region{padding:clamp(48px,7vw,96px) clamp(24px,5vw,72px);border-bottom:1px solid var(--brd)}
            .ad-inner{max-width:1180px;margin:auto}
            .ad-page h1,.ad-page h2,.ad-page h3{font-family:var(--disp);color:var(--txt);text-wrap:balance}
            .ad-page h1{font-size:clamp(38px,7vw,84px);line-height:1;font-weight:800;letter-spacing:-.045em;margin:20px 0}
            .ad-page h2{font-size:clamp(28px,4vw,48px);line-height:1.12;font-weight:800;letter-spacing:-.027em;margin:12px 0 18px}
            .ad-page h3{font-size:clamp(20px,2.6vw,29px);line-height:1.2;font-weight:750;margin:8px 0 12px}
            .ad-page p{color:var(--txt2);line-height:1.75;font-size:clamp(14px,1.35vw,17px)}
            .ad-page .ad-hero{background:radial-gradient(ellipse at 90% 15%,rgba(41,121,242,.16),transparent 40%),var(--bg2);display:grid;align-items:center}
            .ad-hero-grid{display:grid;grid-template-columns:minmax(0,1.16fr) minmax(0,.84fr);gap:clamp(36px,6vw,92px);align-items:center}
            .ad-copy{max-width:780px}.ad-copy p{max-width:62ch}.ad-actions{display:flex;flex-wrap:wrap;gap:14px;align-items:center;margin-top:26px}
            .ad-page .ad-text-link{display:inline-flex;align-items:center;gap:8px;color:var(--blue-lt);font-size:14px;font-weight:700;text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
            .ad-page :is(a,summary):focus-visible{outline:2px solid var(--blue-lt);outline-offset:5px}
            .ad-diagram{border:1px solid var(--brd2);border-radius:var(--r-xl);padding:clamp(24px,4vw,46px);background:var(--card-bg)}
            .ad-diagram svg{display:block;width:100%;max-height:250px;color:var(--blue-lt)}
            .ad-page .ad-mono{font-family:var(--mono);letter-spacing:.09em;text-transform:uppercase;font-size:11px;color:var(--txt3);font-weight:700}
            .ad-repo-list{border-top:1px solid var(--brd);margin-top:30px;list-style:none;padding:0}
            .ad-repo{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(16px,4vw,56px);padding:24px 0;border-bottom:1px solid var(--brd)}
            .ad-repo p+p{margin-top:12px}.ad-repo .ad-boundary{font-size:13px;border-left:3px solid var(--blue);padding-left:12px}.ad-repo .ad-text-link{margin-top:10px}
            .ad-page .ad-scope{background:var(--bg2)}.ad-scope-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(26px,5vw,70px);margin-top:30px}
            .ad-scope-grid article+article{border-left:1px solid var(--brd);padding-left:clamp(18px,3vw,44px)}
            .ad-scope-grid ul{list-style:disc;padding-left:22px;font-size:15px;line-height:1.75;color:var(--txt2)}.ad-scope-grid li+li{margin-top:8px}
            .ad-steps{margin:30px 0 0;border-top:1px solid var(--brd);list-style:none;padding:0}.ad-steps li{display:grid;grid-template-columns:64px 1fr;gap:14px;padding:20px 0;border-bottom:1px solid var(--brd)}
            .ad-steps strong{display:block;color:var(--txt);font-size:19px;margin-bottom:5px}.ad-num{font-family:var(--mono);font-weight:800;color:var(--blue-lt)}
            .ad-faq{max-width:900px;margin:28px auto 0;border-top:1px solid var(--brd)}.ad-faq details{border-bottom:1px solid var(--brd)}.ad-faq summary{padding:17px 2px;cursor:pointer;font-size:clamp(14px,1.6vw,17px);font-weight:700;line-height:1.55;color:var(--txt)}.ad-faq details p{padding:0 18px 20px 2px;font-size:15px}
            .ad-final{text-align:center;background:var(--bg2)}.ad-final p{max-width:700px;margin:auto}.ad-final .ad-actions{justify-content:center}
            @media(max-width:767px){.ad-hero-grid,.ad-repo,.ad-scope-grid{grid-template-columns:1fr}.ad-scope-grid article+article{border-left:0;border-top:1px solid var(--brd);padding:22px 0 0}.ad-repo{gap:12px}.ad-steps li{grid-template-columns:40px 1fr}}
            @media(prefers-reduced-motion:reduce){.ad-page *, .ad-page *::before,.ad-page *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}
        `}</style>
        <div className="ad-page">
            <section className="ad-region ad-hero" aria-labelledby="ad-heading"><div className="ad-inner ad-hero-grid">
                <div className="ad-copy"><span className="section-lbl">Ayamil Coders / Defensive security engineering</span><h1 id="ad-heading">Ayamil <span className="shimmer-txt">Defense</span></h1><p>Transparent, offline software review utilities for release evidence, dependency declarations, configuration structure and backup integrity. Built for maintainers working with authorized local inputs.</p><div className="ad-actions"><a href={ORG} className="btn-p">Explore GitHub organization ↗</a><a href="#repositories" className="ad-text-link">Browse repositories ↓</a></div></div>
                <div className="ad-diagram"><p className="ad-mono">Local evidence / Controlled review</p><svg viewBox="0 0 300 250" fill="none" aria-hidden="true" focusable="false"><circle cx="150" cy="125" r="112" stroke="currentColor" strokeOpacity=".18" strokeDasharray="3 7"/><circle cx="150" cy="125" r="86" stroke="currentColor" strokeOpacity=".32"/><path d="M150 40 214 68v58c0 43-27 70-64 86-37-16-64-43-64-86V68z" fill="currentColor" fillOpacity=".10" stroke="currentColor" strokeWidth="2"/><path d="m120 128 20 20 42-44" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg><p>Focused public repositories for transparent, authorized local evidence review.</p></div>
            </div></section>
            <section id="repositories" className="ad-region" aria-labelledby="ad-repositories"><div className="ad-inner"><span className="section-lbl">Public source collection</span><h2 id="ad-repositories">Tools with defined purposes.</h2><p>Choose a focused utility, not a blanket security claim.</p><ol className="ad-repo-list">{projects.map(([slug,title,area,detail,boundary],i)=><li className="ad-repo" key={slug}><div><span className="ad-mono">{String(i+1).padStart(2,'0')} / {area}</span><h3>{title}</h3><a className="ad-text-link" href={ORG+'/'+slug} aria-label={'Open '+title+' repository on GitHub'}>View repository ↗</a></div><div><p>{detail}</p><p className="ad-boundary">Scope limit: {boundary}</p></div></li>)}</ol></div></section>
            <section className="ad-region ad-scope"><div className="ad-inner"><span className="section-lbl">Defined scope</span><h2>Review evidence, not unrelated infrastructure.</h2><p>Clear limits are part of defensive engineering.</p><div className="ad-scope-grid"><article><h3>Within scope</h3><ul><li>Authorized local file and declaration review.</li><li>Trusted-baseline comparisons and deterministic results.</li><li>Synthetic examples and reproducible checks.</li><li>Privacy-conscious reporting where documented.</li></ul></article><article><h3>Outside scope</h3><ul><li>Unauthorized access to third-party systems.</li><li>Executing untrusted packages, workflows or containers.</li><li>Credential-store inspection and private remote resources.</li><li>Claims of penetration testing, certification or guaranteed security.</li></ul></article></div></div></section>
            <section className="ad-region"><div className="ad-inner"><span className="section-lbl">How to get started</span><h2>A practical evidence review.</h2><ol className="ad-steps">{stages.map(([title,description],i)=><li key={title}><span className="ad-num">{String(i+1).padStart(2,'0')}</span><div><strong>{title}</strong><p>{description}</p></div></li>)}</ol></div></section>
            <section className="ad-region ad-scope"><div className="ad-inner"><div style={{textAlign:'center'}}><span className="section-lbl">Common questions</span><h2>Ayamil Defense FAQ</h2></div><div className="ad-faq">{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
            <section className="ad-region ad-final"><div className="ad-inner"><span className="section-lbl">Source of truth</span><h2>Explore the project source.</h2><p>Use the organization and repository documentation to see the available code, supported inputs, limits and updates.</p><div className="ad-actions"><a href={ORG} className="btn-p">Visit Ayamil Defense ↗</a><Link href="/github" className="ad-text-link">Ayamil Coders GitHub overview</Link></div></div></section>
        </div>
    </>;
}

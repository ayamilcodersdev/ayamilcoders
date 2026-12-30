import { Link } from '@inertiajs/react';
import SEO from '@/components/SEO';

const profile = 'https://github.com/ayamilcodersdev';
const portfolio = 'https://ayamilcodersdev.github.io/website_portfolio/';
const pages = 'https://ayamilcodersdev.github.io/';
const categories = [
    { name: 'Education', detail: 'School concepts with independent field guides, structured content and interactive learning tools.', repo: 'school_websites', example: 'GPS Abid Colony · Number Garden', slug: 'gps_abid_colony', icon: '01' },
    { name: 'Sports & Fitness', detail: 'Sports and fitness concepts demonstrating information architecture, practical visitor flows and mobile layouts.', repo: 'sports_websites', example: 'Farrukh Taekwondo Academy', slug: 'farrukh_taekwondo_academy', icon: '02' },
    { name: 'Pharmacy', detail: 'Independent pharmacy information concepts designed around clear navigation and neutral, publicly attributable information without transactions or medical advice.', repo: 'pharmacy_websites', example: 'Al Hadi Medical Store · Millmark', slug: 'al_hadi_medical_store', icon: '03' },
    { name: 'Real Estate', detail: 'Independent property agency concepts exploring inquiry preparation and accessible browsing, without claiming live inventory, prices or agency affiliation.', repo: 'real_estate_websites', example: 'Universal Property Link · The Viewing Compass', slug: 'universal_property_link', icon: '04' },
];
const faqs = [
    ['What is Ayamil Coders’ GitHub profile?', 'Ayamil Coders publishes public repositories through the GitHub account ayamilcodersdev. The profile and public repositories linked above are the direct places to inspect available source files and documentation.'],
    ['Where can I view the websites without downloading code?', 'Open the live website portfolio or one of the four category galleries. They link to individual concepts hosted on GitHub Pages; a GitHub account is not required to view these public previews.'],
    ['Are these commissioned client projects or official websites?', 'No. The website portfolio is a collection of independent concepts created by Ayamil Coders. The featured institutions and businesses identify the contexts explored; the concepts do not imply a commercial relationship, approval or endorsement.'],
    ['What technologies are used in the website examples?', 'The static website collection demonstrates HTML, CSS and JavaScript, including responsive layouts and interactive elements. Individual repository documentation describes the particular implementation and dependencies.'],
    ['Can I inspect or reuse the source code?', 'Public repositories can be inspected on GitHub. Check each repository’s license and documentation before copying, modifying or redistributing code; public visibility does not itself grant unrestricted reuse rights.'],
    ['Are facts and contact information current?', 'Individual concept source notes describe the public information used at the time of development. The examples are not operational directories, admission portals, medical services or live property listings. Verify current arrangements with the relevant organization directly.'],
    ['Does the portfolio include every Ayamil Coders project?', 'No. The collection covers publicly available website experiments and concepts. It is not a complete record of company work, engagements or confidential client projects.'],
    ['Does a GitHub Pages preview come with a production or search-ranking guarantee?', 'No. Live previews demonstrate an implementation, not production certification, ongoing service availability or guaranteed search placement. Review each project and its documented scope for its intended purpose.'],
];

export default function Github() {
    return (
        <>
            <SEO title="GitHub Repositories & Website Portfolio | Ayamil Coders" description="Explore Ayamil Coders’ public GitHub account, source repositories and live independent website concepts across education, sports, pharmacy and real estate." url="https://ayamilcoders.com/github" schema={{ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://ayamilcoders.com/github#faq', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
            <style>{`
                .gh-page{color:var(--txt);min-width:0;overflow-wrap:anywhere}
                .gh-top{position:relative;padding:clamp(3rem,7vw,6.5rem) clamp(1.25rem,5vw,5rem);background:var(--bg2);border-bottom:1px solid var(--brd);overflow:hidden}
                .gh-intro{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:clamp(2rem,5vw,5rem);align-items:center}
                .gh-page h1,.gh-page h2,.gh-page h3{font-family:var(--disp);font-weight:800;letter-spacing:-.025em;color:var(--txt);line-height:1.12}
                .gh-page h1{font-size:clamp(2.55rem,5.7vw,5.2rem);margin:1rem 0 1.3rem;max-width:15ch}
                .gh-page h2{font-size:clamp(1.8rem,3.4vw,3.1rem);margin:.75rem 0 1rem}
                .gh-page h3{font-size:clamp(1.1rem,2vw,1.4rem);margin:.5rem 0 .6rem}
                .gh-page p,.gh-page li{color:var(--txt2);font-size:clamp(.94rem,1.5vw,1.07rem);line-height:1.75}
                .gh-lead{max-width:45rem;margin:0 0 1.6rem}.gh-actions{display:flex;flex-wrap:wrap;align-items:center;gap:.8rem}
                .gh-actions a,.gh-textlink{min-height:44px;display:inline-flex;gap:.5rem;align-items:center;text-decoration:none}
                .gh-textlink{color:var(--blue-lt);font-weight:700;border-bottom:1px solid var(--brd2);padding:.2rem .1rem}
                .gh-textlink:hover{text-decoration:underline;text-underline-offset:4px}
                .gh-profile,.gh-category{padding:clamp(1rem,3vw,2rem);border:1px solid var(--brd2);background:var(--card-bg);border-radius:var(--r-xl);min-width:0}
                .gh-profile .gh-id{font:700 clamp(1.16rem,2.4vw,1.72rem)/1.4 var(--mono);color:var(--txt);margin:.8rem 0}
                .gh-categories{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem;margin-top:2rem}
                .gh-number{font-family:var(--mono);color:var(--blue-lt);font-size:.8rem;letter-spacing:.14em}
                .gh-category p{margin-bottom:1rem}.gh-category .gh-actions{border-top:1px solid var(--brd);padding-top:.7rem}
                .gh-example{display:block;margin-top:.7rem;color:var(--txt3);font-size:.83rem}.gh-example a{color:var(--blue-lt);text-decoration:underline;text-underline-offset:3px;font-weight:600}
                .gh-review{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(1.6rem,6vw,5rem)}
                .gh-review ol{list-style:decimal;margin:1rem 0;padding-left:1.5rem}.gh-review li{padding:.5rem 0}
                .gh-note{border-left:3px solid var(--blue);padding:1rem 1.2rem;background:var(--card-bg);margin:1.5rem 0 0}
                .gh-faq{max-width:52rem;margin-inline:auto}.gh-faq details{border-bottom:1px solid var(--brd);padding:.3rem 0}
                .gh-faq summary{cursor:pointer;font-weight:700;color:var(--txt);padding:.95rem .2rem;min-height:44px;line-height:1.5}.gh-faq details p{padding:.1rem 1.2rem 1rem}
                .gh-page :is(a,summary):focus-visible{outline:2px solid var(--blue-lt);outline-offset:4px;border-radius:3px}
                @media(max-width:800px){.gh-intro,.gh-review{grid-template-columns:minmax(0,1fr)}}
                @media(max-width:560px){.gh-categories{grid-template-columns:minmax(0,1fr)}.gh-page h1{font-size:clamp(2.45rem,10vw,3.5rem)}}
                @media(prefers-reduced-motion:reduce){.gh-page *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
            `}</style>
            <div className="gh-page">
                <header className="gh-top"><div className="gh-intro"><div>
                    <span className="section-lbl">Open engineering portfolio</span>
                    <h1>Explore our work on <span className="shimmer-txt">GitHub.</span></h1>
                    <p className="gh-lead">Find Ayamil Coders’ public repositories, inspect implementation details and open working website concepts. Explore the source and the live experience side by side.</p>
                    <div className="gh-actions"><a href={profile} className="btn-p">GitHub profile ↗</a><a href={portfolio} className="gh-textlink">Open live portfolio ↗</a></div>
                </div><aside className="gh-profile" aria-label="Public developer profile"><span className="section-lbl">Developer account</span><p className="gh-id">@ayamilcodersdev</p><p>Public source repositories, project notes and GitHub Pages previews.</p><a href={profile+'/website_portfolio'} className="gh-textlink">Portfolio source &amp; documentation ↗</a></aside></div></header>
                <section className="sp" aria-labelledby="gh-collection"><span className="section-lbl">Live concept collection</span><h2 id="gh-collection">Browse by category</h2><p className="gh-lead">The public collection grows over time. Start with a category gallery or choose a representative live concept and compare it with the repository.</p>
                    <div className="gh-categories">{categories.map(({name,detail,repo,example,slug,icon})=><article key={repo} className="gh-category"><span className="gh-number">{icon} / CATEGORY</span><h3>{name}</h3><p>{detail}</p><div className="gh-actions"><a className="gh-textlink" href={pages+repo+'/'} aria-label={'Browse '+name+' live concepts'}>View gallery ↗</a><a className="gh-textlink" href={profile+'/'+repo} aria-label={name+' source repository'}>Source repository ↗</a></div><span className="gh-example">Explore an example: <a href={pages+repo+'/'+slug+'/'}>{example}</a></span></article>)}</div>
                    <p className="gh-note"><strong>Independent concepts.</strong> These are portfolio examples, not commissioned projects or official websites for the featured organizations. They do not establish endorsement or a client relationship.</p></section>
                <div className="divider" role="presentation"/>
                <section className="sp gh-review" aria-labelledby="gh-review"><div><span className="section-lbl">Source to preview</span><h2 id="gh-review">See how ideas become interfaces.</h2><p>Use the repositories and live pages together to understand the implementation, scope and design choices.</p></div><ol><li><strong>Choose a concept.</strong> Open a gallery or the <a className="gh-textlink" href={portfolio}>live portfolio</a>.</li><li><strong>Inspect the source.</strong> Read its documentation, source files and applicable licensing terms.</li><li><strong>Explore the experience.</strong> Navigate on desktop and mobile, and try the demonstrated interactions.</li><li><strong>Understand the boundaries.</strong> A public preview is not an operational website or an assurance of production readiness.</li></ol></section>
                <div className="divider" role="presentation"/>
                <section className="sp" aria-labelledby="gh-faq-heading"><div className="gh-faq"><span className="section-lbl">FAQ</span><h2 id="gh-faq-heading">Frequently asked questions</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
                <div className="divider" role="presentation"/>
                <section className="sp"><span className="section-lbl">Explore more</span><h2>Engineering beyond the portfolio.</h2><p className="gh-lead">Discover our defensive engineering tools, services, and the company behind the public repositories.</p><div className="gh-actions"><Link href="/ayamil-defense" className="btn-p">Ayamil Defense</Link><Link href="/services" className="gh-textlink">Explore services →</Link><Link href="/contact" className="gh-textlink">Contact Ayamil Coders →</Link></div></section>
            </div>
        </>
    );
}

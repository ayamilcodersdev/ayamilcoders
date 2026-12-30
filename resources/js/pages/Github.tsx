import { Link } from '@inertiajs/react';
import SEO from '@/components/SEO';

const profile = 'https://github.com/ayamilcodersdev';
const faqs = [
    ['What is the official Ayamil Developers GitHub account?', 'Ayamil Developers is the public developer identity of Ayamil Coders on GitHub. Its official account handle is ayamilcodersdev. Use the direct profile link on this page to visit the account.'],
    ['What is Ayamil Developers?', 'Ayamil Developers represents Ayamil Coders’ public engineering presence. It provides a direct way to identify the company’s GitHub account and follow public development activity.'],
    ['Is this account part of Ayamil Coders?', 'Yes. The ayamilcodersdev account is the public developer profile associated with Ayamil Coders. This company website provides the official link for reference.'],
    ['How can I identify the correct GitHub profile?', 'Check the exact username ayamilcodersdev and use the direct link on this page. Similar names alone do not establish any association with Ayamil Coders.'],
    ['Do I need a GitHub account to view the profile?', 'Public profile information can generally be viewed without signing in. Some GitHub interactions, such as following an account, may require a GitHub account.'],
    ['Does this profile represent all company work?', 'No. Public development activity is only one part of the company’s engineering presence. Private work and confidential client projects are not necessarily represented there.'],
    ['Is Ayamil Defense the same GitHub account?', 'No. Ayamil Defense has its own dedicated GitHub organization and overview page. Ayamil Developers is the company’s general public developer account.'],
    ['Where should I go for a software project or business inquiry?', 'Use the official Ayamil Coders contact page for business inquiries. The GitHub developer profile is a public identity, not the company’s project intake form.'],
    ['Where can I find the latest public activity?', 'Open the official GitHub profile to see the latest public information directly on GitHub. This introduction does not reproduce changing account statistics.'],
];

export default function Github() {
    return (
        <>
            <SEO title="Ayamil Developers on GitHub | Official Ayamil Coders Profile" description="Meet Ayamil Developers, the official public GitHub developer account of Ayamil Coders. Verify the account identity and visit its public engineering profile." url="https://ayamilcoders.com/github" schema={{ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://ayamilcoders.com/github#faq', mainEntity: faqs.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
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
                .gh-profile{padding:clamp(1rem,3vw,2rem);border:1px solid var(--brd2);background:var(--card-bg);border-radius:var(--r-xl);min-width:0}
                .gh-profile .gh-id{font:700 clamp(1.16rem,2.4vw,1.72rem)/1.4 var(--mono);color:var(--txt);margin:.8rem 0}
                .gh-profile-logo{width:88px;height:88px;object-fit:contain;border-radius:16px;background:#fff;padding:8px;margin-bottom:20px}.gh-account-meta{display:flex;gap:8px;flex-wrap:wrap;margin:1rem 0}.gh-account-meta span{font:600 .75rem/1.4 var(--mono);padding:.4rem .65rem;border:1px solid var(--brd2);border-radius:999px}.gh-explain{max-width:72ch}.gh-explain p+p{margin-top:1rem}
                .gh-number{font-family:var(--mono);color:var(--blue-lt);font-size:.8rem;letter-spacing:.14em}
                .gh-review{display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:clamp(1.6rem,6vw,5rem)}
                .gh-review ol{list-style:decimal;margin:1rem 0;padding-left:1.5rem}.gh-review li{padding:.5rem 0}
                .gh-note{border-left:3px solid var(--blue);padding:1rem 1.2rem;background:var(--card-bg);margin:1.5rem 0 0}
                .gh-faq{max-width:52rem;margin-inline:auto}.gh-faq details{border-bottom:1px solid var(--brd);padding:.3rem 0}
                .gh-faq summary{cursor:pointer;font-weight:700;color:var(--txt);padding:.95rem .2rem;min-height:44px;line-height:1.5}.gh-faq details p{padding:.1rem 1.2rem 1rem}
                .gh-page :is(a,summary):focus-visible{outline:2px solid var(--blue-lt);outline-offset:4px;border-radius:3px}
                @media(max-width:800px){.gh-intro,.gh-review{grid-template-columns:minmax(0,1fr)}}
                @media(max-width:560px){.gh-page h1{font-size:clamp(2.45rem,10vw,3.5rem)}}
                @media(prefers-reduced-motion:reduce){.gh-page *{transition:none!important;animation:none!important;scroll-behavior:auto!important}}
            `}</style>
            <div className="gh-page">
                <header className="gh-top"><div className="gh-intro"><div>
                    <span className="section-lbl">Official developer identity</span>
                    <h1>Ayamil Developers on <span className="shimmer-txt">GitHub.</span></h1>
                    <p className="gh-lead">Meet the public developer account associated with Ayamil Coders. This is our official GitHub presence, a direct window into the public engineering identity of our company.</p>
                    <p className="gh-lead">Whether you are a fellow developer, a potential collaborator or someone discovering our company, begin with the exact account linked here.</p>
                    <div className="gh-actions"><a href={profile} className="btn-p">Visit our GitHub profile ↗</a></div>
                </div><aside className="gh-profile" aria-label="Official GitHub account preview">
                    <img className="gh-profile-logo" src="/logo/ac-512.png" alt="Ayamil Coders logo" width="88" height="88"/>
                    <span className="section-lbl">Developer account preview</span><h2>Ayamil Developers</h2><p className="gh-id">@ayamilcodersdev</p>
                    <p>Ayamil Coders’ official public developer identity on GitHub.</p>
                    <div className="gh-account-meta"><span>GitHub</span><span>Public profile</span></div>
                    <a href={profile} className="gh-textlink">github.com/ayamilcodersdev ↗</a>
                </aside></div></header>
                <section className="sp gh-review" aria-labelledby="gh-about"><div><span className="section-lbl">About our account</span><h2 id="gh-about">One clear developer identity.</h2><p>Ayamil Developers is the name associated with our general GitHub developer presence. The account is distinct from our company website and the dedicated Ayamil Defense organization.</p></div><div className="gh-explain"><h3>Why we introduce it here</h3><p>Our website is the reference point for company identity, official resources and contact information. Linking the exact developer account helps visitors verify the correct profile rather than relying on similar display names.</p><h3>Explore directly on GitHub</h3><p>GitHub provides its own live account view, public activity and account information. Visit the profile itself for the latest details rather than relying on a copied snapshot of changing statistics.</p><p className="gh-note">The profile is a public engineering identity, not the official channel for confidential client work or project contracts.</p></div></section>
                <div className="divider" role="presentation"/>
                <section className="sp" aria-labelledby="gh-faq-heading"><div className="gh-faq"><span className="section-lbl">FAQ</span><h2 id="gh-faq-heading">Frequently asked questions</h2>{faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></section>
                <div className="divider" role="presentation"/>
                <section className="sp"><span className="section-lbl">Explore more</span><h2>Connect with Ayamil Coders.</h2><p className="gh-lead">Learn about the company behind this developer identity, its services and dedicated defensive engineering initiative.</p><div className="gh-actions"><Link href="/ayamil-defense" className="btn-p">Ayamil Defense</Link><Link href="/services" className="gh-textlink">Explore services →</Link><Link href="/contact" className="gh-textlink">Contact Ayamil Coders →</Link></div></section>
            </div>
        </>
    );
}

import { Link } from '@inertiajs/react';
import SEO from '@/components/SEO';

type ProfileLink = {name:string;description:string;url:string};
type FounderProfile = {
    name:string;role:string;company:string;location:string;intro:string;
    image:string;smallImage:string;imageAlt:string;
    socials:{name:string;url:string}[];biography:string[];
    focus:(ProfileLink & {link:string})[];
    approach:{name:string;description:string}[];
    evidence:ProfileLink[];questions:{question:string;answer:string}[];
};

function EvidenceLink({href,children,className}:{href:string;children:React.ReactNode;className?:string}) {
    return href.startsWith('/')
        ? <Link href={href} className={className}>{children}</Link>
        : <a href={href} className={className} target="_blank" rel="noopener noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

export default function Founder({profile}:{profile:FounderProfile}) {
    return <>
        <SEO/>
        <style>{`
            .mm-profile{max-width:1200px;margin:0 auto;padding:clamp(24px,4.5vw,64px) clamp(16px,4vw,44px) 64px}
            .mm-profile *{box-sizing:border-box}
            .mm-profile h1,.mm-profile h2,.mm-profile h3{font-family:var(--disp);color:var(--txt);font-weight:800;line-height:1.1;letter-spacing:-.025em}
            .mm-profile h2{font-size:clamp(26px,3.6vw,44px);margin:0 0 18px}
            .mm-profile h3{font-size:clamp(18px,2vw,24px);margin:0 0 8px}
            .mm-profile p{font-size:clamp(15px,1.35vw,17px);line-height:1.75;color:var(--txt2)}
            .mm-profile a:focus-visible,.mm-profile summary:focus-visible{outline:2px solid var(--blue);outline-offset:4px}
            .mm-breadcrumb{display:flex;align-items:center;flex-wrap:wrap;gap:8px;font-size:13px;color:var(--txt3);margin-bottom:20px}
            .mm-breadcrumb a{color:var(--txt2);text-decoration:underline;text-underline-offset:4px}
            .mm-hero{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);grid-template-areas:"identity portrait" "intro portrait";align-items:center;column-gap:clamp(24px,6vw,76px);row-gap:0;padding:clamp(20px,5vw,68px) 0 42px}
            .mm-identity{grid-area:identity;align-self:end}.mm-intro{grid-area:intro;align-self:start}.mm-portrait{grid-area:portrait}
            .mm-kicker{display:flex;align-items:center;gap:10px;font-family:var(--mono);color:var(--blue-lt);font-size:11px;letter-spacing:.13em;text-transform:uppercase;font-weight:600}
            .mm-kicker:before{content:'';display:block;width:28px;height:2px;background:var(--blue);flex-shrink:0}
            .mm-hero h1{font-size:clamp(44px,7.1vw,94px);line-height:.98;margin:18px 0 20px;letter-spacing:-.065em;overflow-wrap:break-word}
            .mm-role{font-family:var(--disp);font-weight:700;font-size:clamp(17px,2.2vw,24px);color:var(--blue-lt);margin:0 0 7px}
            .mm-location{font-family:var(--mono);font-size:12px;line-height:1.6;color:var(--txt3);margin-bottom:24px}
            .mm-hero p{max-width:58ch;margin:0 0 24px}
            .mm-actions{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
            .mm-actions a{justify-content:center}
            .mm-portrait{position:relative;margin:0;min-width:0;padding:12px;border:1px solid var(--brd);background:var(--card-bg);border-radius:20px;box-shadow:0 12px 45px rgba(12,43,104,.15)}
            .mm-portrait:before,.mm-portrait:after{content:'';position:absolute;z-index:2;width:36px;height:36px;pointer-events:none;border:2px solid var(--blue)}
            .mm-portrait:before{top:6px;left:6px;border-right:0;border-bottom:0;border-top-left-radius:12px}
            .mm-portrait:after{bottom:6px;right:6px;border-left:0;border-top:0;border-bottom-right-radius:12px}
            .mm-portrait img{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;border-radius:12px;background:#e1dedc}
            .mm-portrait figcaption{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin:14px 5px 4px;font:11px/1.5 var(--mono);color:var(--txt2);text-transform:uppercase;letter-spacing:.04em}
            .mm-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));padding:0;margin:0 0 clamp(44px,7vw,86px);border-block:1px solid var(--brd)}
            .mm-facts div{padding:20px clamp(10px,2vw,26px);border-right:1px solid var(--brd)}.mm-facts div:last-child{border-right:0}
            .mm-facts dt{font:10px/1.5 var(--mono);letter-spacing:.09em;text-transform:uppercase;color:var(--txt3);margin-bottom:8px}
            .mm-facts dd{margin:0;color:var(--txt);font-weight:700;font-size:clamp(15px,1.5vw,19px);line-height:1.45}
            .mm-section{padding:clamp(32px,5vw,64px) 0;border-top:1px solid var(--brd)}
            .mm-section .mm-kicker{margin-bottom:14px}
            .mm-story{display:grid;grid-template-columns:minmax(0,.72fr) minmax(0,1.28fr);gap:clamp(24px,5vw,66px)}
            .mm-story h2{max-width:16ch}.mm-story p{margin:0 0 18px}
            .mm-note{border-left:3px solid var(--blue);background:var(--card-bg);padding:18px 20px;margin-top:24px;font-size:14px;line-height:1.65;color:var(--txt2)}
            .mm-focus-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin-top:26px}
            .mm-focus{min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:10px;border:1px solid var(--brd);border-radius:12px;padding:clamp(18px,3vw,30px);background:var(--card-bg)}
            .mm-index{font:11px var(--mono);color:var(--blue-lt);border-bottom:1px solid var(--brd);padding-bottom:6px;width:100%;letter-spacing:.1em}
            .mm-focus p{margin:0 0 8px}.mm-focus a{margin-top:auto}
            .mm-inline{font-size:14px;font-weight:700;color:var(--blue-lt);text-decoration:underline;text-underline-offset:4px;overflow-wrap:anywhere}
            .mm-method{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:24px;margin-top:26px}
            .mm-method article{min-width:0;padding:18px 0;border-top:2px solid var(--blue)}
            .mm-method .mm-index{display:inline-block;width:auto;border-bottom:0;padding:0;margin-bottom:12px}
            .mm-method p{margin:0}
            .mm-evidence{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:0 30px;margin-top:24px}
            .mm-evidence article{padding:20px 0;border-top:1px solid var(--brd);min-width:0}
            .mm-evidence p{margin:0 0 7px}
            .mm-questions details{border-bottom:1px solid var(--brd);padding:14px 0}
            .mm-questions summary{color:var(--txt);font-family:var(--disp);font-weight:700;font-size:clamp(16px,1.7vw,19px);line-height:1.5;cursor:pointer;padding:6px 8px}
            .mm-questions details p{margin:8px 8px 6px}
            .mm-contact{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:28px;align-items:start;background:var(--card-bg);border:1px solid var(--brd);border-radius:16px;padding:clamp(24px,4vw,46px);margin-top:30px}
            .mm-contact p{margin:0 0 20px}.mm-socials{display:grid;gap:8px}
            .mm-socials a{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;border:1px solid var(--brd);border-radius:8px;color:var(--txt);font-weight:700;text-decoration:none;transition:border-color .2s,background .2s}
            .mm-socials a:hover{border-color:var(--blue);background:rgba(41,121,242,.07)}.mm-socials a span{color:var(--blue-lt)}
            @media(max-width:800px){.mm-hero{grid-template-columns:1fr;grid-template-areas:"identity" "portrait" "intro";gap:22px;padding-top:18px}.mm-identity .mm-location{margin-bottom:0}.mm-portrait{width:100%;max-width:520px;margin:0 auto}.mm-story,.mm-contact{grid-template-columns:1fr;gap:18px}.mm-method{grid-template-columns:1fr;gap:8px}.mm-story h2{max-width:unset}}
            @media(max-width:560px){.mm-facts{grid-template-columns:1fr;margin-bottom:38px}.mm-facts div{border-right:0;border-bottom:1px solid var(--brd);padding:12px 5px}.mm-facts div:last-child{border-bottom:0}.mm-focus-grid,.mm-evidence{grid-template-columns:1fr}.mm-hero{padding-bottom:24px;gap:18px}.mm-hero h1{letter-spacing:-.05em;margin:12px 0 13px}.mm-portrait{padding:8px;border-radius:13px;max-width:340px}.mm-intro p{margin-bottom:16px}.mm-portrait img{border-radius:8px}.mm-portrait figcaption{font-size:10px}.mm-actions a{font-size:14px;padding:12px 18px}}
            @media(prefers-reduced-motion:reduce){.mm-socials a{transition:none}}
        `}</style>
        <article className="mm-profile" aria-label="Muhammad Muzamil professional profile">
            <nav className="mm-breadcrumb" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/about">About Us</Link><span aria-hidden="true">/</span><span aria-current="page">{profile.name}</span></nav>
            <header className="mm-hero">
                <div className="mm-identity">
                    <div className="mm-kicker">Official professional profile</div>
                    <h1>{profile.name}</h1>
                    <div className="mm-role">{profile.role} · {profile.company}</div>
                    <div className="mm-location">{profile.location}</div>
                </div>
                <figure className="mm-portrait">
                    <img src={profile.image} srcSet={`${profile.smallImage} 480w, ${profile.image} 960w`} sizes="(max-width: 560px) calc(100vw - 48px), (max-width: 800px) 520px, 500px" alt={profile.imageAlt} width="960" height="960" fetchPriority="high" decoding="async"/>
                    <figcaption><span>{profile.name}</span><span>Ayamil Coders · Founder portrait</span></figcaption>
                </figure>
                <div className="mm-intro">
                    <p>{profile.intro}</p>
                    <div className="mm-actions"><Link href="/contact" className="btn-p">Discuss a project <span aria-hidden="true">→</span></Link><a href="#mm-evidence" className="btn-g">Explore public work</a></div>
                </div>
            </header>
            <dl className="mm-facts">
                <div><dt>Professional role</dt><dd>{profile.role}</dd></div>
                <div><dt>Company</dt><dd><Link href="/about" className="mm-inline">{profile.company}</Link></dd></div>
                <div><dt>Company established</dt><dd><time dateTime="2023-07-21">July 21, 2023</time></dd></div>
            </dl>
            <section className="mm-section mm-story" aria-labelledby="mm-story-heading">
                <header><div className="mm-kicker">01 / Background</div><h2 id="mm-story-heading">From independent developer to founder.</h2><div className="mm-note">This profile identifies Muhammad Muzamil of Ayamil Coders in Sadiqabad, Pakistan, through his role, company and approved public profiles.</div></header>
                <div>{profile.biography.map(p=><p key={p}>{p}</p>)}<Link href="/about" className="mm-inline">Read the company story →</Link></div>
            </section>
            <section className="mm-section" aria-labelledby="mm-focus-heading">
                <div className="mm-kicker">02 / Professional focus</div><h2 id="mm-focus-heading">Software built around real requirements.</h2><p>Explore the engineering disciplines and publicly documented resources associated with Ayamil Coders. These are company services and initiatives, not claims of individual authorship or guaranteed project outcomes.</p>
                <div className="mm-focus-grid">{profile.focus.map((item,i)=><article className="mm-focus" key={item.name}><span className="mm-index">0{i+1} / ENGINEERING</span><h3>{item.name}</h3><p>{item.description}</p><EvidenceLink className="mm-inline" href={item.url}>{item.link} →</EvidenceLink></article>)}</div>
            </section>
            <section className="mm-section" aria-labelledby="mm-method-heading">
                <div className="mm-kicker">03 / Engineering approach</div><h2 id="mm-method-heading">A practical development philosophy.</h2><p>The company’s published development approach emphasizes clearly defined scope, engineering quality and evidence-led delivery.</p>
                <div className="mm-method">{profile.approach.map((item,i)=><article key={item.name}><span className="mm-index">STEP 0{i+1}</span><h3>{item.name}</h3><p>{item.description}</p></article>)}</div>
            </section>
            <section className="mm-section" id="mm-evidence" aria-labelledby="mm-evidence-heading">
                <div className="mm-kicker">04 / Public references</div><h2 id="mm-evidence-heading">Explore company records and engineering work.</h2>
                <p>Use the official company resources and documented public initiatives to understand the professional context of this founder profile.</p>
                <div className="mm-evidence">{profile.evidence.map(item=><article key={item.url}><h3><EvidenceLink href={item.url} className="mm-inline">{item.name}</EvidenceLink></h3><p>{item.description}</p></article>)}</div>
            </section>
            <section className="mm-section mm-questions" aria-labelledby="mm-faq-heading">
                <div className="mm-kicker">05 / Identity & professional information</div><h2 id="mm-faq-heading">Frequently asked questions.</h2>
                {profile.questions.map(({question,answer})=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
            </section>
            <section className="mm-contact" aria-labelledby="mm-connect-heading">
                <div><div className="mm-kicker">06 / Professional contact</div><h2 id="mm-connect-heading">Connect with Muhammad Muzamil.</h2><p>Follow the approved personal social profiles below. For software and technology project inquiries, contact Ayamil Coders through the company’s official channels.</p><Link href="/contact" className="btn-p">Contact Ayamil Coders <span aria-hidden="true">→</span></Link></div>
                <div className="mm-socials" aria-label="Official personal social profiles">{profile.socials.map(({name,url})=><a key={url} href={url} target="_blank" rel="me noopener noreferrer" aria-label={`${profile.name} on ${name}`}>{name}<span aria-hidden="true">↗</span></a>)}</div>
            </section>
        </article>
    </>;
}

import { Link } from '@inertiajs/react';
import { ArrowUpRight, BookOpen, Globe, Instagram, ShieldCheck, Sparkles } from 'lucide-react';
import SEO from '@/components/SEO';

const portraits = {
    hero: '/images/niva-main-portrait.webp',
    work: '/images/niva-at-work.webp',
    guidance: '/images/niva-guidance.webp',
};

function EditorialPortrait({ src, alt, index, label, variant }: { src: string; alt: string; index: string; label: string; variant: 'hero' | 'work' | 'guidance' }) {
    return (
        <figure className={`niva-editorial niva-editorial--${variant}`}>
            <div className="niva-editorial-line" aria-hidden="true"><span>NIVA / AYAMIL CODERS</span><span>{index}</span></div>
            <div className="niva-editorial-stage">
                <span className="niva-frame-plate" aria-hidden="true" />
                <span className="niva-frame-grid" aria-hidden="true" />
                <div className="niva-frame-window">
                    <picture>
                        <source media="(max-width: 639px)" srcSet={`${src.replace('.webp', '-640.webp')} 640w, ${src} 1122w`} sizes="calc(100vw - 90px)" />
                        <img src={src} alt={alt} width="1122" height="1402" decoding="async" loading={variant === 'hero' ? 'eager' : 'lazy'} fetchPriority={variant === 'hero' ? 'high' : 'low'} />
                    </picture>
                </div>
                <span className="niva-bracket niva-bracket--top" aria-hidden="true" />
                <span className="niva-bracket niva-bracket--bottom" aria-hidden="true" />
                <span className="niva-frame-tab" aria-hidden="true"><Sparkles size={14} /> NIVA AI</span>
            </div>
            <figcaption><span>{label}</span><small>AI-generated visual identity</small></figcaption>
        </figure>
    );
}
const channels = [
    { title: 'Niva AI website', detail: 'Introduction, capabilities and public information.', href: 'https://niva.ayamilcoders.com/', icon: Globe },
    { title: 'Internship profile', detail: 'Niva AI’s public role in the internship portal.', href: 'https://intern.ayamilcoders.com/niva-ai/', icon: BookOpen },
    { title: 'Instagram · @ayamilniva', detail: 'Niva’s AI-generated public content.', href: 'https://www.instagram.com/ayamilniva/', icon: Instagram },
];

const faqs = [
    { question: 'What is Niva AI?', answer: 'Niva AI is Ayamil Coders’ AI assistant persona, introduced to explain the company’s work and support relevant conversations and information workflows.' },
    { question: 'Is Niva a human employee?', answer: 'No. Niva is an AI assistant, not a human employee or independent decision-maker. Images portraying Niva are AI-generated visual representations.' },
    { question: 'Can Niva approve my internship or project?', answer: 'Niva can help explain the available information, but official internship decisions and project commitments remain subject to the relevant Ayamil Coders process and human oversight.' },
    { question: 'Where can I find more about Niva?', answer: 'The dedicated Niva AI website, public internship profile and official Instagram account are linked on this page.' },
    { question: 'Should I share my private information with Niva?', answer: 'Do not share passwords, verification codes, payment credentials or other confidential information. Use the appropriate official company channel for sensitive inquiries.' },
    { question: 'Does Niva have a visual identity?', answer: 'Yes. Niva is represented by a fictional AI-generated visual persona, not photographs of an actual employee. The visual portrayal helps identify its public brand.' },
    { question: 'Is information from Niva always current?', answer: 'AI responses may be incomplete or outdated. For current eligibility, fees, services or official decisions, consult the relevant company page or authorized contact channel.' },
    { question: 'Where do I send an internship application?', answer: 'Apply through the official Ayamil Coders Internship Portal. Niva’s public profile and this information page are not application forms.' },
    { question: 'Can Niva make a contractual commitment?', answer: 'No. Contracts, quotations, project approvals and recruitment commitments follow the appropriate company process and authorized human review.' },
];

const styles = `
.niva-overview{color:var(--txt);background:var(--bg);overflow:clip}
.niva-overview *{box-sizing:border-box}
.niva-wrap{max-width:1160px;width:calc(100% - 40px);margin-inline:auto}
.niva-band{padding:clamp(56px,8vw,112px) 0;border-top:1px solid var(--brd)}
.niva-hero{padding:clamp(44px,6vw,84px) 0;background:radial-gradient(ellipse at 87% 8%,rgba(41,121,242,.14),transparent 52%)}
.niva-overview h1,.niva-overview h2{font-family:var(--disp);font-weight:750;letter-spacing:-.045em;line-height:1.1;margin:0;color:var(--txt)}
.niva-overview h1{font-size:clamp(46px,8vw,100px)}
.niva-overview h2{font-size:clamp(32px,5vw,57px)}
.niva-overview h3{font-family:var(--disp);font-size:clamp(19px,2.5vw,23px);font-weight:700;margin:0 0 8px;color:var(--txt)}
.niva-overview p{font-size:16px;line-height:1.75;color:var(--txt2);margin:0}
.niva-overview .niva-lead{font-size:clamp(18px,2.5vw,24px);line-height:1.6;margin:24px 0;max-width:34ch}
.niva-kicker{display:flex;align-items:center;gap:9px;margin-bottom:18px;color:var(--blue-lt);font-family:var(--mono);font-size:12px;letter-spacing:.12em;text-transform:uppercase;font-weight:650}
.niva-kicker:before{content:"";display:block;width:24px;height:1px;background:currentColor;flex:none}
.niva-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(30px,6vw,88px);align-items:center}
.niva-actions{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
.niva-action{display:inline-flex;align-items:center;justify-content:center;gap:9px;padding:14px 21px;border:1px solid var(--brd2);border-radius:11px;color:var(--txt);font-weight:700;text-decoration:none;min-height:44px}
.niva-action.primary{background:#0552df;border-color:#0552df;color:white}
.niva-action:hover{border-color:var(--blue);text-decoration:none}
.niva-overview a:focus-visible,.niva-overview summary:focus-visible{outline:3px solid var(--blue);outline-offset:4px}

/* A shared editorial image system: offset architectural planes, disciplined
   asymmetry, a crisp blue edge treatment and unobstructed original portraits. */
.niva-hero{position:relative;isolation:isolate;overflow:hidden}
.niva-hero::before{content:"";position:absolute;z-index:-1;inset:0 0 0 44%;background:linear-gradient(143deg,transparent 12%,rgba(5,82,223,.08) 42%,transparent 69%),linear-gradient(90deg,transparent calc(100% - 1px),rgba(85,146,245,.08) 0);background-size:auto,70px 100%;mask-image:linear-gradient(to left,#000,transparent)}
.niva-hero-copy{position:relative;min-width:0}
.niva-hero-copy h1{max-width:12ch}
.niva-identity{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));margin-top:38px;max-width:550px;column-gap:24px;border-top:1px solid var(--brd)}
.niva-identity div{padding:14px 0;border-bottom:1px solid var(--brd)}
.niva-identity dt{color:var(--txt3);font:500 11px var(--mono);letter-spacing:.065em;text-transform:uppercase;margin-bottom:7px}
.niva-identity dd{margin:0;font-size:14px;font-weight:700;line-height:1.5}
.niva-editorial{--frame-inset:22px;position:relative;isolation:isolate;min-width:0;margin:0;padding:0 14px}
.niva-editorial-line{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 15px;font:600 10px var(--mono);letter-spacing:.15em;color:var(--blue-lt)}
.niva-editorial-stage{position:relative;isolation:isolate;padding:var(--frame-inset) calc(var(--frame-inset) + 12px) var(--frame-inset) var(--frame-inset)}
.niva-frame-plate{position:absolute;z-index:-2;inset:0 0 12px 38%;background:linear-gradient(145deg,#1264f1 0%,#12326b 50%,#0a1b36 100%);clip-path:polygon(0 0,calc(100% - 36px) 0,100% 36px,100% 100%,0 100%)}
.niva-frame-grid{position:absolute;z-index:-1;inset:12px 12px 0 0;border:1px solid color-mix(in srgb,var(--blue) 44%,var(--brd));background:repeating-linear-gradient(0deg,transparent 0,transparent 30px,rgba(70,137,241,.09) 31px),repeating-linear-gradient(90deg,transparent 0,transparent 30px,rgba(70,137,241,.09) 31px);clip-path:polygon(0 0,100% 0,100% 100%,24px 100%,0 calc(100% - 24px))}
.niva-frame-window{position:relative;overflow:hidden;aspect-ratio:4/5;border:1px solid rgba(142,179,238,.56);box-shadow:0 20px 55px rgba(0,0,0,.36)}
.niva-frame-window picture{display:block;width:100%;height:100%}
.niva-frame-window img{display:block;width:100%;height:100%;object-fit:cover;object-position:center;transition:transform .5s ease-out}
.niva-frame-window:after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 1px rgba(255,255,255,.12)}
.niva-bracket{position:absolute;width:44px;height:44px;pointer-events:none;z-index:2;border-color:#90b8ff;border-style:solid}
.niva-bracket--top{top:12px;left:10px;border-width:2px 0 0 2px}
.niva-bracket--bottom{bottom:12px;right:23px;border-width:0 2px 2px 0}
.niva-frame-tab{position:absolute;z-index:3;bottom:32px;right:0;display:inline-flex;gap:7px;align-items:center;padding:10px 14px;background:#0552df;color:white;border:1px solid #659aff;font:600 11px var(--mono);letter-spacing:.09em;box-shadow:0 6px 15px rgba(3,18,49,.34)}
.niva-editorial figcaption{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:13px 13px 0;padding:10px 0;border-bottom:1px solid var(--brd);font:600 12px var(--mono);color:var(--txt)}.niva-editorial figcaption small{font:500 10px var(--mono);color:var(--txt2);text-align:right}
.niva-editorial--hero{max-width:500px;margin-inline:auto;width:100%}
.niva-editorial--work .niva-frame-plate{inset:9px 32% 0 0;clip-path:polygon(0 26px,26px 0,100% 0,100% 100%,0 100%)}
.niva-editorial--work .niva-frame-grid{inset:0 0 14px 12px}
.niva-editorial--guidance .niva-frame-plate{inset:0 0 20px 28%;background:linear-gradient(160deg,#0b2852,#0552df)}
.niva-story{display:grid;grid-template-columns:minmax(0,.88fr) minmax(0,1.12fr);align-items:center;gap:clamp(34px,7vw,100px)}
.niva-story--reverse{grid-template-columns:minmax(0,1.12fr) minmax(0,.88fr)}
.niva-story .niva-editorial{max-width:470px;width:100%;margin-inline:auto}
.niva-story-copy h2{max-width:15ch}.niva-story-copy>p{margin-top:20px;max-width:58ch}
.niva-story-list{list-style:none;padding:0;margin:26px 0 0;border-top:1px solid var(--brd)}
.niva-story-list li{display:grid;grid-template-columns:32px 1fr;gap:9px;padding:15px 0;border-bottom:1px solid var(--brd);color:var(--txt2);font-size:14px;line-height:1.6}
.niva-story-list li>span{font:650 11px var(--mono);color:var(--blue-lt);padding-top:4px}.niva-story-list strong{color:var(--txt);display:block;font-weight:700}
.niva-story-note{margin-top:22px;border-left:2px solid var(--blue);padding:2px 0 2px 15px;font-size:13px!important}
.niva-section-intro{margin:18px 0 32px;max-width:65ch}
.niva-rows{margin-top:38px;border-top:1px solid var(--brd)}
.niva-row{display:grid;grid-template-columns:44px minmax(0,1fr) minmax(0,1.4fr);align-items:start;gap:20px;padding:25px 0;border-bottom:1px solid var(--brd)}
.niva-no{font-family:var(--mono);color:var(--blue-lt);font-size:12px;letter-spacing:.1em;padding-top:4px}
.niva-channels{margin-top:36px;border-top:1px solid var(--brd)}
.niva-channel{display:grid;grid-template-columns:44px minmax(0,1fr) 22px;align-items:center;gap:18px;border-bottom:1px solid var(--brd);padding:24px 0;color:var(--txt);text-decoration:none}
.niva-channel:hover h3{color:var(--blue-lt)}.niva-channel>svg{color:var(--blue-lt)}
.niva-channel-icon{display:grid;place-items:center;background:rgba(41,121,242,.12);color:var(--blue-lt);width:44px;height:44px;border-radius:10px}
.niva-boundary{background:var(--surf2);border-top:1px solid var(--brd);border-bottom:1px solid var(--brd)}
.niva-faq{border-bottom:1px solid var(--brd);padding:18px 0}
.niva-faq summary{cursor:pointer;font-size:17px;font-weight:650;color:var(--txt);padding:7px 0}
.niva-faq p{margin:10px 0 5px;max-width:72ch}
@media(max-width:800px){.niva-grid{grid-template-columns:1fr}.niva-hero-copy{display:contents}.niva-hero-intro{order:0}.niva-editorial--hero{order:1}.niva-identity{order:2;margin-top:0;max-width:520px;column-gap:12px}.niva-story,.niva-story--reverse{grid-template-columns:1fr;gap:32px}.niva-story--reverse .niva-editorial{grid-row:1}.niva-editorial{--frame-inset:16px;padding:0 6px}.niva-bracket--top{top:7px;left:6px}.niva-bracket--bottom{bottom:7px;right:20px}.niva-frame-tab{bottom:23px}.niva-editorial figcaption{margin-inline:4px}.niva-row{grid-template-columns:32px minmax(0,1fr);gap:10px}.niva-row>p{grid-column:2}.niva-wrap{width:calc(100% - 32px)}}
@media(prefers-reduced-motion:no-preference){.niva-action,.niva-channel h3{transition:color .2s,border-color .2s,background .2s}.niva-editorial:hover img{transform:scale(1.025)}}
@media(prefers-reduced-motion:reduce){.niva-overview *,.niva-overview *::before,.niva-overview *::after{animation:none!important;transition:none!important}}
`;

export default function NivaAi() {
    return <>
        <SEO title="Niva AI | Ayamil Coders AI Assistant" description="Meet Niva AI, the AI assistant persona of Ayamil Coders. Learn about its role, limits, public channels and the internship profile." url="https://ayamilcoders.com/niva-ai"
            schema={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
        <style>{styles}</style>
        <div className="niva-overview">
            <section className="niva-hero" aria-labelledby="niva-title">
                <div className="niva-wrap niva-grid">
                    <div className="niva-hero-copy"><div className="niva-hero-intro"><span className="niva-kicker">AI identity · Ayamil Coders</span>
                        <h1 id="niva-title">Meet Niva AI.</h1>
                        <p className="niva-lead">An AI assistant persona from Ayamil Coders, designed to make information about our work, technology and internship program easier to understand.</p>
                        <div className="niva-actions">
                            <a className="niva-action primary" href="https://niva.ayamilcoders.com/">Explore Niva’s website <ArrowUpRight size={18} aria-hidden="true" /></a>
                            <a className="niva-action" href="#niva-role">Understand the role</a>
                        </div>
                        </div><dl className="niva-identity" aria-label="Identity at a glance"><div><dt>Name</dt><dd>Niva AI</dd></div><div><dt>Organization</dt><dd>Ayamil Coders</dd></div><div><dt>Identity type</dt><dd>AI assistant</dd></div><div><dt>Official decisions</dt><dd>Human oversight</dd></div></dl>
                    </div>
                    <EditorialPortrait src={portraits.hero} alt="Niva AI, fictional visual identity of Ayamil Coders in a royal-blue corporate polo" index="01 / 03" label="Identity portrait" variant="hero" />
                </div>
            </section>
            <section className="niva-band" id="niva-role" aria-labelledby="niva-role-heading"><div className="niva-wrap">
                <span className="niva-kicker">Role and purpose</span><h2 id="niva-role-heading">An assistant, not a substitute for people.</h2>
                <p className="niva-section-intro">Niva represents an AI-assisted approach to communication. Its public introduction brings together technology topics, company information and internship guidance while keeping its identity and limits transparent.</p>
                <div className="niva-rows">{[
                    ['Company information', 'Help visitors understand where to find public information about Ayamil Coders and its services.'],
                    ['Technology communication', 'Support clear explanations of technology topics and relevant public content.'],
                    ['Internship guidance', 'Help explain published internship information and connect visitors with the official program pages.'],
                    ['Public resource navigation', 'Point visitors to the right official resource for a company introduction, developer profile or program inquiry.'],
                    ['Responsible assistance', 'Keep AI-assisted explanations separate from formal decisions and avoid relying on AI alone for sensitive or binding matters.'],
                ].map(([title, detail], i) => <div className="niva-row" key={title}><span className="niva-no">0{i + 1}</span><h3>{title}</h3><p>{detail}</p></div>)}</div>
            </div></section>
            <section className="niva-band" aria-labelledby="niva-work-heading"><div className="niva-wrap niva-story">
                <EditorialPortrait src={portraits.work} alt="AI-generated representation of Niva reviewing information at a laptop" index="02 / 03" label="Focused work" variant="work" />
                <div className="niva-story-copy"><span className="niva-kicker">Technology & information</span><h2 id="niva-work-heading">Clarity before complexity.</h2>
                    <p>Niva helps organize information about the company, explain technical topics and guide users toward relevant public documentation. The goal is to make technical conversations more approachable, from first questions through to the next practical step.</p>
                    <ul className="niva-story-list">
                        <li><span>01</span><div><strong>Understand the question</strong>Identify the topic and what the visitor wants to accomplish.</div></li>
                        <li><span>02</span><div><strong>Make information useful</strong>Explain in clear language, and distinguish facts from uncertain details.</div></li>
                        <li><span>03</span><div><strong>Connect the next step</strong>Refer to official company resources and relevant technical documentation.</div></li>
                    </ul>
                    <p className="niva-story-note">The portrait illustrates Niva’s brand role; it does not depict a human employee or an actual workstation.</p>
                </div>
            </div></section>
            <section className="niva-band" aria-labelledby="niva-guidance-heading"><div className="niva-wrap niva-story niva-story--reverse">
                <div className="niva-story-copy"><span className="niva-kicker">Communication & guidance</span><h2 id="niva-guidance-heading">Approachable by design.</h2>
                    <p>Whether someone is exploring our services, looking for internship information or navigating our public developer resources, Niva is an accessible starting point for understanding the available pathways.</p>
                    <ul className="niva-story-list">
                        <li><span>01</span><div><strong>Company inquiries</strong>Learn about the company and find the appropriate contact route.</div></li>
                        <li><span>02</span><div><strong>Internship information</strong>Understand the published programme and visit the official portal for applications.</div></li>
                        <li><span>03</span><div><strong>Clear escalation</strong>Official decisions, quotations and commitments remain with the appropriate authorized company process.</div></li>
                    </ul>
                    <div className="niva-actions"><Link href="/careers" className="niva-action primary">Internship programme <ArrowUpRight size={18} aria-hidden="true" /></Link><Link href="/contact" className="niva-action">Contact the company</Link></div>
                </div>
                <EditorialPortrait src={portraits.guidance} alt="AI-generated representation of Niva in a professional conversation" index="03 / 03" label="Friendly guidance" variant="guidance" />
            </div></section>
            <section className="niva-band" aria-labelledby="niva-identity-heading"><div className="niva-wrap niva-grid" style={{alignItems:'start'}}>
                <div><span className="niva-kicker">The Niva identity</span><h2 id="niva-identity-heading">Technology with a recognizable voice.</h2></div>
                <div><p>Niva is an artificial intelligence persona associated with Ayamil Coders. A distinct name and visual style make the assistant easier to recognize across its official public pages and published communications.</p><p style={{marginTop:16}}>The persona is illustrative rather than a claim of human identity. Visitors should use the official company website, internship portal and contact channels as the source for current terms and decisions.</p></div>
            </div></section>
            <section className="niva-band niva-boundary" aria-labelledby="niva-boundary"><div className="niva-wrap niva-grid">
                <div><span className="niva-kicker"><ShieldCheck size={19} aria-hidden="true" /> Responsible AI</span><h2 id="niva-boundary">Clear identity.<br />Clear boundaries.</h2></div>
                <div><p>Niva is artificial intelligence, not a human representative authorized to make binding decisions. AI-generated visuals illustrate its persona rather than depict a real employee. AI responses may be incomplete or inaccurate; use the official company process to verify important information.</p><p style={{ marginTop: 16 }}>Never provide passwords, verification codes, financial credentials or confidential records. Official project, recruitment and contractual matters belong with the appropriate Ayamil Coders process.</p><div className="niva-actions"><Link href="/contact" className="niva-action">Company contact</Link></div></div>
            </div></section>
            <section className="niva-band" aria-labelledby="niva-channels"><div className="niva-wrap">
                <span className="niva-kicker">Find Niva online</span><h2 id="niva-channels">Official public channels.</h2><p className="niva-section-intro">Explore Niva’s identity and published role through these dedicated resources.</p>
                <div className="niva-channels">{channels.map(({ title, detail, href, icon: Icon }) => <a href={href} key={href} className="niva-channel"><span className="niva-channel-icon"><Icon size={22} aria-hidden="true" /></span><div><h3>{title}</h3><p>{detail}</p></div><ArrowUpRight size={20} aria-hidden="true" /></a>)}</div>
            </div></section>
            <section className="niva-band" aria-labelledby="niva-questions"><div className="niva-wrap niva-grid" style={{alignItems:'start'}}>
                <div><span className="niva-kicker">Frequently asked questions</span><h2 id="niva-questions">Get to know Niva.</h2></div>
                <div>{faqs.map(({question,answer}) => <details className="niva-faq" key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
            </div></section>
        </div>
    </>;
}

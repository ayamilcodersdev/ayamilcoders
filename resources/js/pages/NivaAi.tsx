import { Link } from '@inertiajs/react';
import { ArrowUpRight, Bot, BookOpen, Globe, Instagram, ShieldCheck } from 'lucide-react';
import SEO from '@/components/SEO';

const approvedPortrait = '/images/niva-main-portrait.webp';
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
.niva-identity{min-width:0;padding:clamp(18px,2.8vw,30px);background:linear-gradient(145deg,rgba(41,121,242,.14),transparent 70%),var(--surf2);border:1px solid var(--brd);border-radius:18px}
.niva-portrait{margin:0 0 24px;border:1px solid var(--brd);border-radius:14px;overflow:hidden}.niva-portrait img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;object-position:center 35%}.niva-portrait figcaption{padding:10px 14px;font-size:12px;color:var(--txt2)}
.niva-symbol{position:relative;display:grid;place-items:center;aspect-ratio:1/1;max-width:270px;margin:0 auto 24px;border-radius:50%;background:radial-gradient(circle,rgba(41,121,242,.25) 0,transparent 62%);border:1px solid rgba(41,121,242,.32)}
.niva-symbol::before,.niva-symbol::after{content:"";position:absolute;inset:15%;border:1px solid rgba(41,121,242,.45);border-radius:50%}
.niva-symbol::after{inset:31%;border-style:dashed;border-color:var(--blue)}
.niva-symbol svg{position:relative;z-index:1;color:var(--blue-lt);width:28%;height:28%}
.niva-identity dl{margin:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));column-gap:18px}.niva-identity dl>div{display:flex;flex-direction:column;gap:5px;border-top:1px solid var(--brd);padding:10px 0}
.niva-identity dt{color:var(--txt3);font-size:13px}.niva-identity dd{margin:0;font-size:14px;font-weight:700}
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
@media(max-width:800px){.niva-grid{grid-template-columns:1fr}.niva-identity{max-width:520px}.niva-identity dl{column-gap:12px}.niva-row{grid-template-columns:32px minmax(0,1fr);gap:10px}.niva-row>p{grid-column:2}.niva-wrap{width:calc(100% - 32px)}}
@media(prefers-reduced-motion:no-preference){.niva-action,.niva-channel h3{transition:color .2s,border-color .2s,background .2s}}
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
                    <div><span className="niva-kicker">AI identity · Ayamil Coders</span>
                        <h1 id="niva-title">Meet Niva AI.</h1>
                        <p className="niva-lead">An AI assistant persona from Ayamil Coders, designed to make information about our work, technology and internship program easier to understand.</p>
                        <div className="niva-actions">
                            <a className="niva-action primary" href="https://niva.ayamilcoders.com/">Explore Niva’s website <ArrowUpRight size={18} aria-hidden="true" /></a>
                            <a className="niva-action" href="#niva-role">Understand the role</a>
                        </div>
                    </div>
                    <div className="niva-identity">
                        {approvedPortrait ? <figure className="niva-portrait"><img src={approvedPortrait} alt="Niva AI, fictional visual identity of Ayamil Coders" width="1122" height="1402" decoding="async" fetchPriority="high"/><figcaption>AI-generated brand portrait · Niva AI</figcaption></figure> : <div className="niva-symbol" aria-hidden="true"><Bot strokeWidth={1.2} /></div>}
                        <div className="niva-kicker">Identity at a glance</div>
                        <dl><div><dt>Name</dt><dd>Niva AI</dd></div><div><dt>Organization</dt><dd>Ayamil Coders</dd></div><div><dt>Identity type</dt><dd>AI assistant</dd></div><div><dt>Human oversight</dt><dd>Required for official decisions</dd></div></dl>
                    </div>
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

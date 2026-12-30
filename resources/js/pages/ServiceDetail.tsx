import { Link } from '@inertiajs/react';
import SEO from '@/components/SEO';
import ServiceLinks from '@/components/ServiceLinks';

type ServiceEvidence = {label:string; heading:string; paragraphs:string[]; links:[string,string][]};
type ServiceData = {title:string; label:string; description:string; heading:string; intro:string; capabilities:[string,string][]; deliverables:string[]; questions:[string,string][]; evidence?:ServiceEvidence};

export default function ServiceDetail({service}: {service:ServiceData}) {
    return <>
        <SEO title={service.title} description={service.description}/>
        <style>{`
          .engineering-detail{max-width:1120px;margin:0 auto;padding:clamp(26px,5vw,72px) clamp(16px,4vw,36px)}
          .engineering-detail h1,.engineering-detail h2,.engineering-detail h3{font-family:var(--disp);font-weight:800;line-height:1.2;color:var(--txt)}
          .engineering-detail h1{font-size:clamp(30px,5.4vw,62px);letter-spacing:-.035em;margin:14px 0 18px;max-width:19ch}
          .engineering-detail h2{font-size:clamp(22px,3vw,34px);margin:0 0 20px}
          .engineering-detail h3{font-size:clamp(18px,2vw,22px);margin:8px 0}
          .engineering-detail p,.engineering-detail li{font-size:clamp(15px,1.3vw,17px);line-height:1.75;color:var(--txt2)}
          .engineering-detail section{margin-top:clamp(36px,7vw,76px)}
          .engineering-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,280px),1fr));gap:16px}
          .engineering-card{border:1px solid var(--brd);padding:clamp(18px,3vw,28px);border-radius:16px;background:var(--card-bg)}
          .engineering-evidence{border:1px solid var(--brd);border-inline-start:3px solid var(--blue);padding:clamp(18px,4vw,42px);border-radius:16px;background:var(--card-bg)}
          .engineering-evidence .section-lbl{display:block;margin-bottom:12px}
          .engineering-evidence p{max-width:78ch;margin:0 0 14px}
          .engineering-evidence ul{display:flex;flex-direction:column;align-items:flex-start;gap:10px;margin:22px 0 0;padding:0;list-style:none}
          .engineering-evidence a{overflow-wrap:anywhere}
          .engineering-detail details{border-bottom:1px solid var(--brd);padding:14px 0}
          .engineering-detail summary{font-weight:700;color:var(--txt);cursor:pointer;line-height:1.5;padding:6px}
          .engineering-detail details p{margin:8px 6px}
          .engineering-detail a:focus-visible,.engineering-detail summary:focus-visible{outline:2px solid var(--blue);outline-offset:4px}
          .engineering-detail nav{font-size:14px;color:var(--txt2);margin-bottom:24px}
          .engineering-detail nav a,.engineering-detail .engineering-inline{color:var(--txt);text-decoration:underline;text-underline-offset:4px}
        `}</style>
        <article className="engineering-detail">
            <nav aria-label="Breadcrumb"><Link href="/">Home</Link> / <Link href="/services">Services</Link> / <span aria-current="page">{service.label}</span></nav>
            <header>
                <span className="section-lbl">AYAMIL CODERS • SOFTWARE ENGINEERING</span>
                <h1>{service.heading}</h1>
                <p style={{maxWidth:'75ch',marginBottom:24}}>{service.intro}</p>
                <Link href="/contact" className="btn-p">Discuss your project</Link>
            </header>
            <section aria-labelledby="scope-heading">
                <h2 id="scope-heading">What we can help with</h2>
                <div className="engineering-grid">{service.capabilities.map(([name,description],i)=><div className="engineering-card" key={name}><span className="section-lbl">0{i+1}</span><h3>{name}</h3><p>{description}</p></div>)}</div>
            </section>
            <section aria-labelledby="deliverables-heading">
                <h2 id="deliverables-heading">Example engagement deliverables</h2>
                <ul style={{paddingLeft:'1.5rem',listStyle:'disc'}}>{service.deliverables.map(item=><li key={item}>{item}</li>)}</ul>
                <p>Final scope, timelines, access requirements and commercial terms are agreed before work begins.</p>
            </section>
            {service.evidence && <section className="engineering-evidence" aria-labelledby="engineering-evidence-heading">
                <span className="section-lbl">{service.evidence.label}</span>
                <h2 id="engineering-evidence-heading">{service.evidence.heading}</h2>
                {service.evidence.paragraphs.map(paragraph=><p key={paragraph}>{paragraph}</p>)}
                <ul>{service.evidence.links.map(([label,href])=><li key={href}>{href.startsWith('/')
                    ? <Link className="engineering-inline" href={href}>{label}</Link>
                    : <a className="engineering-inline" href={href}>{label}</a>}</li>)}</ul>
            </section>}
            <section aria-labelledby="questions-heading">
                <h2 id="questions-heading">Questions to ask before starting</h2>
                {service.questions.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
            </section>
            <section>
                <h2>Work with Ayamil Coders</h2>
                <p>Based in <Link className="engineering-inline" href="/top-it-company-sadiqabad">Sadiqabad, Rahim Yar Khan, Punjab</Link>, serving clients remotely. Verify our <Link className="engineering-inline" href="/company-registration">company registration</Link>, explore <Link className="engineering-inline" href="/github">our developer profile</Link> or review <Link className="engineering-inline" href="/ayamil-defense">Ayamil Defense</Link>'s public engineering resources.</p>
                <Link href="/contact" className="btn-g">Contact the team</Link>
            </section>
        </article>
        <ServiceLinks/>
    </>;
}

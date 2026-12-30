import { Link } from '@inertiajs/react';

const links = [
    ['Web development', '/services/web-development'],
    ['AI development, automation & LLMs', '/services/ai-development'],
    ['Blockchain development', '/services/blockchain-development'],
    ['Defensive cybersecurity', '/services/cybersecurity'],
    ['Bug fixing & QA', '/services/bug-fixing'],
] as const;

export default function ServiceLinks({id = "engineering-service-links"}: {id?: string}) {
    return <section aria-labelledby={id} style={{maxWidth:'1120px',margin:'0 auto',padding:'clamp(24px,4vw,48px) clamp(16px,4vw,36px)'}}>
        <span className="section-lbl">ENGINEERING CAPABILITIES</span>
        <h2 id={id} style={{fontFamily:'var(--disp)',fontWeight:800,fontSize:'clamp(24px,3vw,36px)',lineHeight:1.2,margin:'12px 0'}}>Find the right software service</h2>
        <p style={{color:'var(--txt2)',maxWidth:'70ch',lineHeight:1.7}}>Explore what each service covers, how we scope your project, and what you can expect from a technical review or development engagement.</p>
        <ul style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(min(100%,240px),1fr))',gap:'12px',listStyle:'none',padding:0,margin:'20px 0'}}>
            {links.map(([label, href]) => <li key={href}><Link href={href} style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:'10px',padding:'16px',minHeight:'58px',border:'1px solid var(--brd)',borderRadius:'12px',color:'var(--txt)',background:'var(--card-bg)',fontWeight:650,textDecoration:'none'}}>{label}<span aria-hidden="true" style={{color:'var(--blue-lt)'}}>↗</span></Link></li>)}
        </ul>
    </section>;
}

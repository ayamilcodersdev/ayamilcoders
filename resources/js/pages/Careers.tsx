import { Link } from '@inertiajs/react';
import SEO from '@/components/SEO';

const portal = 'https://intern.ayamilcoders.com/';
const tracks = [
    ['01', 'Website Development', 'Build responsive and accessible personal web projects with HTML, CSS, Tailwind CSS, JavaScript, PHP and Laravel.'],
    ['02', 'UI / UX Design', 'Practice interface design, usability, visual hierarchy and responsive design through independent concepts.'],
    ['03', 'AI & Machine Learning', 'Explore AI fundamentals and build your own practical learning projects using appropriate tools and datasets.'],
    ['04', 'Data Science', 'Practice data preparation, analysis, visualization and interpretation using suitable learning datasets.'],
    ['05', 'AI Algorithms', 'Develop understanding of algorithms, model evaluation and problem-solving through self-contained exercises.'],
    ['06', 'Blockchain Development', 'Learn foundational blockchain development and safe testing through personal educational projects.'],
] as const;

const process = [
    ['01 / Apply', 'Create your application through the official internship portal; select a suitable learning track.'],
    ['02 / Review', 'The team reviews your application and basic knowledge. If accepted, review the offer in the portal.'],
    ['03 / Learn', 'Complete your own practice tasks, submit work for review and manage your progress through the portal.'],
    ['04 / Complete', 'Meet the agreed term and program requirements before receiving your internship certificate.'],
] as const;

const faq = [
    ['Does Ayamil Coders offer internships?', 'Yes. Ayamil Coders offers an unpaid, remote internship program for eligible learners. Visit the official internship portal for current availability and application details.'],
    ['Is the internship free?', 'Yes. There is no application, registration, training or certificate fee. Paid internships and paid vacancies are not currently offered through this page.'],
    ['Who can apply?', 'Applicants need basic knowledge of their selected field, a laptop and a reliable internet connection. The program does not impose an age limit. The team reviews applications individually.'],
    ['How long is the internship?', 'The program typically lasts one to three months, depending on the agreed offer. Schedules are flexible and public holidays are off. Leave or extensions can be requested through the portal.'],
    ['Is it remote or in Sadiqabad?', 'Ayamil Coders is based in Sadiqabad, Rahim Yar Khan, Punjab, Pakistan. The internship itself is remote; participants can learn from their own location.'],
    ['Will I work on client projects?', 'No. The program is for your own learning and portfolio projects, not unpaid Ayamil Coders internal or client work. You write and own your work and publish it to your personal GitHub when appropriate.'],
    ['Do I get a certificate?', 'A certificate is available after the agreed internship duration and completion requirements are met. No certificate fee applies. Completion before the agreed end date is not offered.'],
    ['What languages can I use?', 'English, Urdu and Hindi are supported for communication and learning guidance.'],
    ['Does an internship guarantee a paid position?', 'No. The internship is for learning; a paid role is not guaranteed. Any future opportunity would be communicated separately.'],
    ['Where do I apply or check my progress?', 'Use the official Ayamil Coders Internship Portal. This main website provides program information only and does not collect internship applications.'],
    ['Can I apply as a complete beginner?', 'The internship requires basic knowledge in the chosen field. If you are new to it, first practice the foundational skills before applying.'],
    ['What kind of work will I submit?', 'You will work on personal learning tasks relevant to your track. Your own code and documentation can form a portfolio of work; follow the assignment submission instructions in the portal.'],
    ['Can I request time off or an extension?', 'Yes. Leave and extension requests are handled through the official internship portal, subject to the applicable program process.'],
    ['Is a paid internship or full-time job open?', 'Paid internships and paid vacancies are currently closed. Eligible applicants can explore the unpaid remote program through the internship portal.'],
] as const;

export default function Careers() {
    return (
        <>
            <SEO title="Ayamil Coders Internship Program | Remote Unpaid Internship in Pakistan" description="Official Ayamil Coders internship information: free, unpaid remote learning in website development, UI/UX, AI, data science and blockchain. Apply on the internship portal." url="https://ayamilcoders.com/careers" schema={{ '@context': 'https://schema.org', '@type': 'FAQPage', '@id': 'https://ayamilcoders.com/careers#faq', mainEntity: faq.map(([question, answer]) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) }} />
            <style>{`
                .intern-landing { color:var(--txt); }
                .intern-landing h2 { font:800 clamp(25px,4vw,42px)/1.15 var(--disp);letter-spacing:-.025em;margin:12px 0 18px; }
                .intern-landing p { color:var(--txt2);line-height:1.75; }
                .intern-actions { display:flex;flex-wrap:wrap;gap:12px; margin-top:26px; }
                .intern-hero-grid { display:grid;grid-template-columns:minmax(0,1.65fr) minmax(240px,1fr);gap:32px;align-items:center; }
                .intern-status { border:1px solid var(--brd);border-radius:20px;background:var(--card-bg);padding:24px; }
                .intern-status dl { display:grid;gap:14px;margin-top:16px; }
                .intern-status dl div { border-top:1px solid var(--brd);padding-top:12px; }
                .intern-status dt,.intern-eyebrow { color:var(--txt3);font:500 11px/1.5 var(--mono);text-transform:uppercase;letter-spacing:.08em; }
                .intern-status dd { color:var(--txt);font-weight:700;margin-top:3px; }
                .intern-grid { display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-top:26px; }
                .intern-card { border:1px solid var(--brd);border-radius:16px;background:var(--card-bg);padding:22px;min-width:0; }
                .intern-card h3 { font:700 18px/1.4 var(--disp);margin:10px 0 8px; }
                .intern-card p { font-size:14px; }
                .intern-split { display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;align-items:start; }
                .intern-list { display:grid;gap:12px;margin-top:14px;padding:0;list-style:none; }
                .intern-list li { padding:12px 0;border-bottom:1px solid var(--brd);color:var(--txt2);line-height:1.65; }
                .intern-list strong { color:var(--txt); }
                .intern-steps { display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-top:24px; }
                .intern-faq { display:grid;gap:12px;margin-top:24px; }
                .intern-faq details { border:1px solid var(--brd);background:var(--card-bg);border-radius:12px;padding:16px 20px; }
                .intern-faq summary { cursor:pointer;font-weight:700;line-height:1.55; }
                .intern-faq details p { margin-top:10px;font-size:14px; }
                .intern-landing a:focus-visible,.intern-landing summary:focus-visible { outline:2px solid var(--blue-lt);outline-offset:4px; }
                .intern-note { border-left:3px solid var(--blue-lt);padding:12px 16px;margin-top:24px;background:var(--card-bg); }
                @media(max-width:900px){.intern-hero-grid,.intern-split{grid-template-columns:1fr}.intern-grid,.intern-steps{grid-template-columns:repeat(2,minmax(0,1fr));}}
                @media(max-width:540px){.intern-grid,.intern-steps{grid-template-columns:1fr}.intern-actions a{width:100%;justify-content:center}.intern-card,.intern-status{padding:18px}}
            `}</style>
            <div className="intern-landing">
                <section className="page-hero">
                    <div className="intern-hero-grid">
                        <div>
                            <span className="section-lbl">Official Internship Program</span>
                            <h1 style={{fontFamily:'var(--disp)',fontWeight:800,fontSize:'clamp(35px,6vw,68px)',letterSpacing:'-.04em',lineHeight:1.06,margin:'12px 0 20px'}}>
                                Build your skills.<br/><span className="shimmer-txt">Learn with Ayamil Coders.</span>
                            </h1>
                            <p style={{maxWidth:650,fontSize:16}}>Ayamil Coders is a software company based in Sadiqabad, Punjab, Pakistan. Our remote internship program helps eligible learners develop practical skills through their own independent projects, guided learning and structured feedback.</p>
                            <div className="intern-actions">
                                <a href={portal} className="btn-p">Open Internship Portal →</a>
                                <a href="#program" className="btn-g">Explore the program ↓</a>
                            </div>
                        </div>
                        <aside className="intern-status" aria-label="Program at a glance">
                            <span className="intern-eyebrow">Program at a glance</span>
                            <dl>
                                <div><dt>Format</dt><dd>100% remote</dd></div>
                                <div><dt>Duration</dt><dd>1–3 months</dd></div>
                                <div><dt>Fees</dt><dd>PKR 0 · No fee</dd></div>
                                <div><dt>Compensation</dt><dd>Unpaid internship</dd></div>
                                <div><dt>Applications</dt><dd>Official portal only</dd></div>
                            </dl>
                        </aside>
                    </div>
                    <p className="intern-note">Paid vacancies and paid internships are currently closed. The unpaid internship program is available through the official portal, subject to review and availability.</p>
                </section>
                <section id="program" className="sp">
                    <span className="section-lbl">Learning paths</span>
                    <h2>Choose your internship track.</h2>
                    <p>Develop skills in the area that matches your existing foundation and learning goals. The portal lists application requirements and available tracks.</p>
                    <div className="intern-grid">
                        {tracks.map(([number,title,description])=><article key={number} className="intern-card"><span className="intern-eyebrow">Track {number}</span><h3>{title}</h3><p>{description}</p></article>)}
                    </div>
                </section>
                <div className="divider"/>
                <section className="sp intern-split" id="eligibility">
                    <div><span className="section-lbl">Eligibility</span><h2>Start with a foundation.</h2><p>This program is designed for learners with introductory knowledge, not a replacement for a beginner course.</p>
                        <ul className="intern-list">
                            <li><strong>Basic skills:</strong> understanding of your selected field is required.</li>
                            <li><strong>Equipment:</strong> a laptop and internet connection are required.</li>
                            <li><strong>Communication:</strong> English, Urdu or Hindi.</li>
                            <li><strong>Age:</strong> no age limit; application review and program requirements still apply.</li>
                        </ul>
                    </div>
                    <div><span className="section-lbl">Learning, not labor</span><h2>Your portfolio stays yours.</h2><p>Unpaid interns work on their own independent learning exercises, not client or company production work.</p>
                        <ul className="intern-list">
                            <li><strong>Personal projects:</strong> write your own code and maintain your personal GitHub repository.</li>
                            <li><strong>Flexible schedule:</strong> learn remotely; public holidays are off.</li>
                            <li><strong>Progress:</strong> submit tasks and receive reviews in the internship portal.</li>
                            <li><strong>Completion:</strong> finish the agreed duration and requirements for a certificate, at no fee.</li>
                        </ul>
                    </div>
                </section>
                <div className="divider"/>
                <section className="sp intern-split" id="learning-experience">
                    <div><span className="section-lbl">Learning experience</span><h2>Practice, review, improve.</h2><p>A learning assignment should help you understand the subject through practical work, not just reproduce a solution. Use the tasks as opportunities to develop your own implementation, document your approach and identify what you still need to learn.</p><p style={{marginTop:16}}>The program is structured around your agreed term and selected learning track. Reviews and progress records are available through the official portal.</p></div>
                    <div><span className="section-lbl">Prepare before applying</span><h2>Make the most of your time.</h2><ul className="intern-list"><li><strong>Choose a track:</strong> identify a field in which you already have introductory knowledge.</li><li><strong>Set up your tools:</strong> make sure you can work remotely on your laptop with a dependable internet connection.</li><li><strong>Build independently:</strong> practice creating, testing and documenting your own work.</li><li><strong>Use the portal:</strong> read the current availability, requirements and agreed offer details before starting.</li></ul></div>
                </section>
                <div className="divider"/>
                <section className="sp" id="application-process">
                    <span className="section-lbl">Application journey</span><h2>From application to completion.</h2>
                    <p>Manage your application, offer, assignments and progress in one place, without a separate careers form on this site.</p>
                    <div className="intern-steps">{process.map(([title,description])=><article className="intern-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}</div>
                    <div className="intern-actions"><a className="btn-p" href={portal}>Visit the official portal →</a></div>
                </section>
                <div className="divider"/>
                <section className="sp" id="faq">
                    <span className="section-lbl">Frequently asked questions</span><h2>Know before you apply.</h2>
                    <div className="intern-faq">{faq.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
                </section>
                <div className="divider"/>
                <section className="sp" aria-label="Official resources"><span className="section-lbl">Official resources</span><h2>Ready to explore?</h2><p>Check the official internship portal for all current details and applications, or learn more about Ayamil Coders and its AI assistant.</p>
                    <div className="intern-actions"><a href={portal} className="btn-p">Internship Portal →</a><Link href="/niva-ai" className="btn-g">About Niva AI</Link><Link href="/about" className="btn-g">About Ayamil Coders</Link></div>
                </section>
            </div>
        </>
    );
}

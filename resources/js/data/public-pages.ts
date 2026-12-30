/** V29: single source of truth for searchable public routes. Align with app/Support/PublicSeo.php. */
export type PublicPageEntry = { url:string; name:string; desc:string; keywords:string };
export const PUBLIC_PAGES: readonly PublicPageEntry[] = [
  {url:'/',name:'Home',desc:'Company overview and services',keywords:'homepage welcome ayamil coders start'},
  {url:'/about',name:'Our Story & Team',desc:'Our origin, leadership and company history',keywords:'about us story history 2022 leadership hidden partner founder naming birthday'},
  {url:'/services',name:'Services & Expertise',desc:'Development, AI, blockchain and bug fixing',keywords:'software custom website web development Laravel React blockchain smart contracts AI SEO security debugging repair service'},
  {url:'/services/web-development',name:'Custom Web Development',desc:'Websites, ecommerce, Laravel and React applications',keywords:'web developer Sadiqabad responsive website ecommerce Laravel React Node PHP web app API frontend backend'},
  {url:'/services/ai-development',name:'AI Development & Automation',desc:'AI agents, LLM integration, RAG and business automation',keywords:'AI developer artificial intelligence chatbot workflow automation agents LLM retrieval RAG machine learning Python FastAPI voice assistant'},
  {url:'/services/blockchain-development',name:'Blockchain & Smart Contracts',desc:'Solidity, Web3 and wallet integration',keywords:'blockchain developer Solidity smart contract Web3 Ethereum wallet testnet'},
  {url:'/services/cybersecurity',name:'Defensive Cybersecurity',desc:'Authorized software security review and maintenance',keywords:'cybersecurity security code review dependency SBOM hardening backup configuration integrity'},
  {url:'/services/bug-fixing',name:'Bug Fixing & Quality Assurance',desc:'Debugging, performance and regression testing',keywords:'website errors Laravel React debugging performance optimization QA accessibility'},
  {url:'/solutions',name:'Solutions',desc:'Technology solutions and project challenges',keywords:'solutions troubleshooting search visibility technical consulting problems'},
  {url:'/contact',name:'Contact & Project Inquiry',desc:'Send a development project brief',keywords:'contact WhatsApp phone email estimate quote consultation hire enquiry'},
  {url:'/benefits',name:'Client Benefits',desc:'Reasons to work with Ayamil Coders',keywords:'benefits support three months maintenance trust process client'},
  {url:'/careers',name:'Internship Program',desc:'Free unpaid remote internship information and official application portal',keywords:'Ayamil Coders internship Pakistan Sadiqabad Rahim Yar Khan remote free unpaid internship certificate training application frontend UI UX AI data science blockchain'},
  {url:'/niva-ai',name:'Niva AI',desc:'Official Ayamil Coders AI assistant and resources',keywords:'Ayamil Niva AI assistant Niva artificial intelligence automation official AI sidekick'},
  {url:'/github',name:'Ayamil Coders on GitHub',desc:'Official Ayamil Developers GitHub account and public developer identity',keywords:'Ayamil Coders GitHub Ayamil Developers ayamilcodersdev official developer profile account public identity'},
  {url:'/ayamil-defense',name:'Ayamil Defense',desc:'Official defensive Python tooling and local audit repositories',keywords:'Ayamil Defense github offline defensive security software integrity SBOM backup configuration supply chain audit Python'},
  {url:'/ceo',name:'CEO — Hidden Partner',desc:'Chief Executive Officer and our story',keywords:'hidden partner chief executive officer leadership birthday july 21 ceo'},
  {url:'/muhammad-muzamil',name:'Muhammad Muzamil — Founder & Lead Developer',desc:'Official professional profile, biography and social links',keywords:'Muhammad Muzamil founder lead developer Ayamil Coders Sadiqabad biography'},
  {url:'/company-registration',name:'Company Registration & Share Capital',desc:'SECP verification, capital and financial indicators',keywords:'company shares share value share price capital valuation registered face value book value cash per share live ledger NTN SECP corporate registration'},
  {url:'/top-it-company-sadiqabad',name:'IT Company in Sadiqabad',desc:'Local software development in Punjab',keywords:'Sadiqabad Rahim Yar Khan RYK local IT web developer Punjab'},
  {url:'/best-software-house-pakistan',name:'Software House in Pakistan',desc:'Pakistan-wide software and technology services',keywords:'best software house Pakistan national software company agency developers'},
  {url:'/updates',name:'Updates & Changelog',desc:'Documented website history and updates',keywords:'changelog releases history update development archive'},
  {url:'/privacy-policy',name:'Privacy Policy',desc:'Information and data privacy',keywords:'privacy security information personal data GDPR'},
  {url:'/terms',name:'Terms & Conditions',desc:'Project and website terms',keywords:'terms conditions agreement policies services legal'},
  {url:'/refund-policy',name:'Refund Policy',desc:'Payment and refund conditions',keywords:'refund return cancellation payment policy'},
  {url:'/cookie-policy',name:'Cookie Policy',desc:'Cookie and website technology information',keywords:'cookie consent tracking analytics cookies'},
  {url:'/disclaimer',name:'Disclaimer',desc:'Scope, legal and informational notices',keywords:'disclaimer liability information legal risk'},
];
/** Landing anchors verified in actual pages. */
export const PUBLIC_SECTIONS: readonly PublicPageEntry[] = [
  {url:'/services#web-development',name:'Web Development',desc:'Custom web applications and Laravel',keywords:'website custom frontend backend React PHP development'},
  {url:'/services#blockchain-development',name:'Blockchain Development',desc:'Smart contracts, tokens and DApps',keywords:'web3 Solidity Ethereum BSC NFT defi'},
  {url:'/services#ai-development',name:'AI Development',desc:'AI automation and intelligent applications',keywords:'machine learning artificial intelligence LLM OpenAI workflows'},
  {url:'/services#bug-fixing',name:'Bug Fixing',desc:'Code repair and troubleshooting',keywords:'error fix debugging security patches 500 performance'},
  {url:'/about#story',name:'Our Origin Story',desc:'The beginning of Ayamil Coders',keywords:'2022 hidden partner 21 July 2023 birthday Ayamil name history'},
];
export const PUBLIC_SEARCH_ENTRIES = [...PUBLIC_PAGES, ...PUBLIC_SECTIONS] as const;

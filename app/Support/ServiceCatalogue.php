<?php

namespace App\Support;

/** Public, scope-based capabilities. Specific commitments require a project brief. */
final class ServiceCatalogue
{
    public static function all(): array
    {
        return [
            '/services/web-development' => [
                'title' => 'Custom Web Development in Sadiqabad & Pakistan | Ayamil Coders',
                'label' => 'Web Development',
                'description' => 'Custom website design, ecommerce, Laravel and React web applications, APIs and responsive interfaces from Ayamil Coders in Sadiqabad, Pakistan.',
                'heading' => 'Custom web development for businesses',
                'intro' => 'Looking for a web development company in Sadiqabad or Rahim Yar Khan? Ayamil Coders builds business websites, online stores and custom web applications for clients across Pakistan and remotely. We plan the experience, frontend, backend and deployment around your customers and business workflow.',
                'capabilities' => [
                    ['Website design and ecommerce','Responsive landing pages, school information websites, gym and fitness sites, real estate websites, product catalogs and ecommerce interfaces with clear navigation and enquiry paths.'],
                    ['Full-stack applications','React, Next.js, Laravel, PHP and Node.js applications, API integration, authentication, dashboards and database-backed workflows.'],
                    ['Modernization and maintenance','Review an existing site, address mobile layout issues, improve loading and accessibility, resolve bugs and plan maintainable updates.'],
                ],
                'deliverables' => ['Requirements and page or workflow map','Responsive implementation and acceptance tests','Documented deployment and agreed maintenance scope'],
                'evidence' => [
                    'label' => 'PUBLIC PORTFOLIO CONCEPT · DOCUMENTED ENGINEERING',
                    'heading' => 'A property website that helps visitors make decisions',
                    'paragraphs' => [
                        'A website can be useful before an enquiry, even when it does not maintain its own listings database. Our independent Compare Before You Commit concept illustrates this for a Sadiqabad property agency. Its seven pages combine residential and commercial viewing guidance with a private two-property worksheet.',
                        'Visitors can mark ten comparison fields, reset selections and print an A4 worksheet. No selection is transmitted or stored by the site. Semantic HTML and responsive styling keep content available on smaller screens and navigation usable without JavaScript. The published verification notes document 28 responsive browser checks across seven pages and four viewport sizes, plus keyboard, worksheet and print checks.',
                        'This is an independently developed portfolio demonstration, not a commissioned project or endorsement by Al Noor Real Estate. It contains no live listings, customer data or claimed business results.',
                    ],
                    'links' => [
                        ['Open the independent property website concept', 'https://ayamilcodersdev.github.io/real_estate_websites/al_noor_real_estate/'],
                        ['Read project design and verification notes', 'https://github.com/ayamilcodersdev/real_estate_websites/blob/main/al_noor_real_estate/README.md'],
                        ['Browse school, fitness, pharmacy and property website concepts', 'https://ayamilcodersdev.github.io/website_portfolio/'],
                    ],
                ],
                'questions' => [
                    ['Can you build on my existing Laravel or React website?', 'Yes. We first review the existing code and dependencies, then agree the feature or issue scope before making changes. A full rebuild is not always necessary.'],
                    ['Do you work with businesses outside Sadiqabad?', 'Yes. Ayamil Coders is based in Sadiqabad and works remotely with businesses across Pakistan and internationally.'],
                    ['How much does website development cost in Pakistan?', 'The main cost drivers are page count, original design, content preparation, custom features, payments or booking integrations and the extent of testing. Hosting, domain registration and maintenance may be separate. A defined scope makes a website development quote easier to compare; share your brief so we can assess it.'],
                    ['Can you build a website for a school, gym, property business or product catalogue?', 'Yes. We can outline relevant pages, mobile navigation, accessible enquiry or catalogue features, and any approved booking or content-management workflow. The public portfolio contains independent design concepts; an actual business website needs current approved information, permissions and a defined project scope.'],
                    ['How do I request a website quote?', 'Share your business goal, required pages, integrations, reference design and launch schedule through our contact page. Pricing and delivery dates depend on scope.'],
                ],
            ],
            '/services/ai-development' => [
                'title' => 'AI Development, Automation & LLM Integration | Ayamil Coders',
                'label' => 'AI Development & Automation',
                'description' => 'AI application development, business workflow automation, custom AI agents, chatbots, voice interfaces, RAG and LLM integrations in Sadiqabad, Pakistan.',
                'heading' => 'AI development and intelligent automation',
                'intro' => 'Ayamil Coders builds AI-powered applications and integrations for business workflows. We help define where an AI assistant, language model or automation can reduce manual effort while preserving human oversight and protecting business data.',
                'capabilities' => [
                    ['Custom AI agents and assistants','Customer support chatbots, internal knowledge assistants, structured information extraction and voice-enabled interfaces. Define what the assistant can access, when it asks for help, and how its answers are evaluated.'],
                    ['LLM integration and retrieval','Large language model (LLM) APIs, retrieval-augmented generation (RAG), document search, prompt design, structured outputs and local-model feasibility. Choose a model based on accuracy, latency, operating cost and privacy.'],
                    ['Business and document automation','Connect existing forms, software and APIs to automate routine data handling, document extraction and repetitive steps. Include validation, error handling, access controls and human approval for consequential actions.'],
                    ['AI application engineering','Python, FastAPI, JavaScript and existing application backends for practical integrations; evaluation against representative use cases before production rollout.'],
                ],
                'deliverables' => ['Workflow and data-access requirements','Prototype with evaluation criteria and representative tests','Deployment, monitoring and agreed maintenance plan'],
                'evidence' => [
                    'label' => 'ENGINEERING METHOD · DIGITAL ASSISTANTS',
                    'heading' => 'Choose retrieval before retraining for changing business knowledge',
                    'paragraphs' => [
                        'When a business chatbot answers from changing service information or approved documents, retrieving relevant sources at request time is often more suitable than storing every factual change in model weights. Separate document indexing, answer generation and external actions; keep source references in replies and restrict retrieval to records the user is permitted to access.',
                        'Fine-tuning is a different choice: it can adapt recurring behavior, response formats or specialized examples, but frequently changing facts are usually better supplied at retrieval time. A pilot should test supported answers, wrong or missing sources, uncertain questions and any required handoff to a person before integrating with live systems. This is an engineering approach, not a performance guarantee or a claim about an undisclosed client deployment.',
                    ],
                    'links' => [
                        ['Explore Niva AI, our company AI assistant', '/niva-ai'],
                    ],
                ],
                'questions' => [
                    ['Can you integrate AI into an existing web application?', 'Yes, subject to the application architecture and access. We select an integration approach and test it without unnecessarily replacing the existing system.'],
                    ['What is RAG and when is it useful?', 'Retrieval-augmented generation supplies relevant approved documents or records to an AI model before it answers. It is useful for knowledge assistants that need current, source-grounded information.'],
                    ['Can an AI workflow run locally?', 'Sometimes. Local deployment depends on model size, memory, speed and privacy requirements. We assess feasibility before promising a specific model or performance.'],
                    ['Can you automate customer support or PDF and document processing?', 'We can scope an assistant that answers from approved information or a workflow that extracts selected fields from documents and passes them to your application. Actual accuracy must be tested on representative samples, with validation and human review for uncertain results.'],
                    ['What affects the cost of an AI integration?', 'The main drivers are data preparation, model or API operating costs, retrieval and application integration, access controls, evaluation and monitoring. A prototype with measurable acceptance criteria helps decide whether local hosting or a managed API fits your workflow.'],
                ],
            ],
            '/services/blockchain-development' => [
                'title' => 'Blockchain & Smart Contract Development | Ayamil Coders Pakistan',
                'label' => 'Blockchain Development',
                'description' => 'Solidity smart contract development, Web3 interfaces, wallet connectivity and blockchain application engineering by Ayamil Coders in Pakistan.',
                'heading' => 'Blockchain applications and smart contract engineering',
                'intro' => 'Ayamil Coders works on blockchain software, smart contracts and Web3 application interfaces. We define the on-chain and off-chain requirements, wallet interactions and testing scope before implementing a solution.',
                'capabilities' => [
                    ['Solidity and EVM development','Smart contract interfaces, token-standard implementations and testnet validation with a clearly defined specification.'],
                    ['Web3 integration','Connect wallets, read blockchain data, handle transaction states and build application interfaces that clearly communicate network and transaction requirements.'],
                    ['Existing code review','Review authorized contracts and application code, reproduce defects, assess dependencies and test fixes. Independent security assurance may be needed before deployment involving real assets.'],
                ],
                'deliverables' => ['Architecture and contract requirements','Testnet or local development tests','Deployment and handover documentation'],
                'questions' => [
                    ['Can you integrate wallet connectivity into a website?', 'Yes, wallet integration is a software development capability. The wallet type, supported network and transaction flow must be agreed before implementation.'],
                    ['Can a code review guarantee a contract is secure?', 'No. Testing and review reduce risk but cannot guarantee security. Independent specialist audits may be needed for contracts handling real value.'],
                    ['Can you develop and test a Solidity smart contract before mainnet?', 'A scoped contract can be evaluated in a local development environment and on an appropriate test network using non-production assets. We agree expected behavior, permissions, failure cases and deployment requirements first. Passing a testnet exercise does not certify mainnet safety.'],
                    ['Can you connect a Web3 wallet without holding user funds?', 'A wallet-connected application can let users authorize their own transactions through compatible wallet software. The custody model, network, permissions and transaction disclosures must be explicitly agreed. We do not need a user’s private key for standard wallet connectivity.'],
                    ['Do you provide investment advice?', 'No. Our blockchain work concerns software engineering, not investment returns or financial advice.'],
                ],
            ],
            '/services/cybersecurity' => [
                'title' => 'Defensive Cybersecurity & Software Security Review | Ayamil Coders',
                'label' => 'Defensive Cybersecurity',
                'description' => 'Authorized software security review, dependency checks, code hardening, backup integrity and defensive engineering resources from Ayamil Coders and Ayamil Defense.',
                'heading' => 'Defensive cybersecurity and secure software engineering',
                'intro' => 'Ayamil Coders helps address software security concerns through authorized code review, defensive maintenance and reproducible evidence. Ayamil Defense is our public engineering initiative for offline security-related utilities.',
                'capabilities' => [
                    ['Secure application maintenance','Review access control, software dependencies, configuration and known issues in systems you own or are authorized to maintain. Define the boundaries before reviewing.'],
                    ['Dependency and release evidence','Use local dependency declarations, software bills of materials (SBOM), workflow files and container references to identify review findings.'],
                    ['Backup and configuration integrity','Compare trusted backup manifests and configuration records for drift and unexpected changes. Findings support investigation rather than automatic remediation.'],
                ],
                'deliverables' => ['Agreed authorized review scope','Reproducible findings and remediation priorities','Retest of agreed fixes or documented remaining risks'],
                'evidence' => [
                    'label' => 'PUBLIC ENGINEERING PROJECT · AYAMIL DEFENSE',
                    'heading' => 'Configuration integrity without exposing values',
                    'paragraphs' => [
                        'A production configuration can remain valid JSON after a key disappears or a field changes type, potentially affecting a release. Ayamil Defense’s public JSON Config Drift Audit compares the structure of two authorized local JSON files. It reports additions, removals and data-type changes, with aggregate counts by default and path reporting only by explicit choice.',
                        'Its bounded parser rejects malformed data and duplicate keys. The tool runs offline without transmitting file contents or comparing scalar values. The synthetic example documents two added paths, one removed path and one changed type; it returns a difference status rather than success. A matching structure exits successfully. This utility supports local engineering review; it is not a vulnerability scanner, credential reader or security certification.',
                        'Our related Workflow Policy Audit examines declared GitHub Actions permissions, dependency references and time budgets in authorized local files without running the workflows or contacting external services. Findings are prompts for review and do not prove exploitability or effective runtime permissions.',
                    ],
                    'links' => [
                        ['Inspect JSON Config Drift Audit implementation and examples', 'https://github.com/ayamil-defense/json-config-drift-audit'],
                        ['Inspect Workflow Policy Audit scope and rules', 'https://github.com/ayamil-defense/workflow-policy-audit'],
                        ['Explore Ayamil Defense engineering resources', '/ayamil-defense'],
                    ],
                ],
                'questions' => [
                    ['What is Ayamil Defense?', 'Ayamil Defense is the company initiative publishing offline defensive engineering utilities. Visit the official Ayamil Defense page for the public repositories and their scope.'],
                    ['Do you offer unauthorized scanning or intrusion?', 'No. Work is limited to authorized systems and approved evidence. Public offline tools do not perform intrusion or exploitation.'],
                    ['What can an authorized website security review cover?', 'The scope can cover application access controls, dependency declarations, defensive configurations, backup evidence and selected release checks, using only systems and files the owner has authorized. We agree testing boundaries and evidence-handling requirements before starting.'],
                    ['Does a security review certify my application?', 'No. Review findings are evidence for remediation, not a security certification or guarantee.'],
                ],
            ],
            '/services/bug-fixing' => [
                'title' => 'Website Bug Fixing, QA & Performance Optimization | Ayamil Coders',
                'label' => 'Bug Fixing & QA',
                'description' => 'Fix website errors, Laravel and React bugs, slow pages, broken integrations and responsive layout issues with scope-based software debugging and quality assurance.',
                'heading' => 'Debugging, quality assurance and performance fixes',
                'intro' => 'When an existing website or application fails, Ayamil Coders can review the relevant code and reproduce the problem before recommending a fix. We focus on a verified correction rather than changing unrelated functionality.',
                'capabilities' => [
                    ['Application debugging','Investigate broken forms, API errors, frontend behavior, Laravel/PHP and React/JavaScript problems using reproducible steps and controlled tests.'],
                    ['Performance and accessibility','Assess loading, interaction delays, mobile layout, keyboard behavior and unnecessary resource usage; measure before and after feasible changes.'],
                    ['Regression and release review','Verify the requested fix, check affected paths and preserve working features. Where possible, stage the release and maintain a rollback plan.'],
                ],
                'deliverables' => ['Reproduction and root-cause findings','Targeted code changes with regression checks','Release notes and any known limitations'],
                'questions' => [
                    ['Can you fix a site built by another developer?', 'Yes, provided the project owner authorizes the review and appropriate source or diagnostic access is available. We agree the scope first.'],
                    ['Can you fix a Laravel or PHP HTTP 500 error?', 'We can investigate an authorized application by reproducing the error, reviewing relevant redacted diagnostics, checking framework and PHP compatibility, and identifying the failing route or dependency. A 500 response is a symptom, not proof of a particular cause. We agree a targeted fix, regression checks and a rollback approach before release.'],
                    ['Can you investigate broken forms and API integrations?', 'Yes. We can compare expected and actual requests, validate inputs and responses, inspect authorization and error handling, then test affected success and failure paths without changing unrelated application behavior.'],
                    ['Can you maintain my existing PHP or Laravel website?', 'Maintenance can include agreed framework and dependency updates, bug fixes, regression checks and release notes. The work depends on version compatibility, access, backups and your chosen support scope.'],
                    ['Can you fix a slow website?', 'We can inspect common loading and rendering bottlenecks and propose targeted changes. Actual gains depend on hosting, code, assets and network conditions.'],
                    ['What should I send for a bug report?', 'Share the affected page, expected behavior, reproducible steps, error message and device or browser. Do not send passwords or secret keys in ordinary messages.'],
                ],
            ],
        ];
    }
}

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
                'heading' => 'Web development built around your business',
                'intro' => 'Ayamil Coders develops responsive websites and custom web applications for businesses in Sadiqabad, Rahim Yar Khan, across Pakistan and remotely. We plan the experience, frontend, backend and deployment around the actual users and business workflow.',
                'capabilities' => [
                    ['Business websites and ecommerce','Responsive landing pages, service websites, product catalogs and ecommerce interfaces with clear navigation and usable contact paths.'],
                    ['Full-stack applications','React, Next.js, Laravel, PHP and Node.js applications, API integration, authentication, dashboards and database-backed workflows.'],
                    ['Modernization and maintenance','Review an existing site, address mobile layout issues, improve loading and accessibility, resolve bugs and plan maintainable updates.'],
                ],
                'deliverables' => ['Requirements and page or workflow map','Responsive implementation and acceptance tests','Documented deployment and agreed maintenance scope'],
                'questions' => [
                    ['Can you build on my existing Laravel or React website?', 'Yes. We first review the existing code and dependencies, then agree the feature or issue scope before making changes. A full rebuild is not always necessary.'],
                    ['Do you work with businesses outside Sadiqabad?', 'Yes. Ayamil Coders is based in Sadiqabad and works remotely with businesses across Pakistan and internationally.'],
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
                    ['Custom AI agents and assistants','Conversational support, internal knowledge assistants, structured information extraction and voice-enabled interfaces. Define what the assistant can access, when it asks for help, and how its answers are evaluated.'],
                    ['LLM integration and retrieval','Large language model (LLM) APIs, retrieval-augmented generation (RAG), document search, prompt design, structured outputs and local-model feasibility. Choose a model based on accuracy, latency, operating cost and privacy.'],
                    ['Business process automation','Connect existing forms, software and APIs to automate routine data handling and repetitive steps. Include error handling, access controls, meaningful logs and human approval for consequential actions.'],
                    ['AI application engineering','Python, FastAPI, JavaScript and existing application backends for practical integrations; evaluation against representative use cases before production rollout.'],
                ],
                'deliverables' => ['Workflow and data-access requirements','Prototype with evaluation criteria and representative tests','Deployment, monitoring and agreed maintenance plan'],
                'questions' => [
                    ['Can you integrate AI into an existing web application?', 'Yes, subject to the application architecture and access. We select an integration approach and test it without unnecessarily replacing the existing system.'],
                    ['What is RAG and when is it useful?', 'Retrieval-augmented generation supplies relevant approved documents or records to an AI model before it answers. It is useful for knowledge assistants that need current, source-grounded information.'],
                    ['Can an AI workflow run locally?', 'Sometimes. Local deployment depends on model size, memory, speed and privacy requirements. We assess feasibility before promising a specific model or performance.'],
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
                'questions' => [
                    ['What is Ayamil Defense?', 'Ayamil Defense is the company initiative publishing offline defensive engineering utilities. Visit the official Ayamil Defense page for the public repositories and their scope.'],
                    ['Do you offer unauthorized scanning or intrusion?', 'No. Work is limited to authorized systems and approved evidence. Public offline tools do not perform intrusion or exploitation.'],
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
                    ['Can you fix a slow website?', 'We can inspect common loading and rendering bottlenecks and propose targeted changes. Actual gains depend on hosting, code, assets and network conditions.'],
                    ['What should I send for a bug report?', 'Share the affected page, expected behavior, reproducible steps, error message and device or browser. Do not send passwords or secret keys in ordinary messages.'],
                ],
            ],
        ];
    }
}

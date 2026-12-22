---
title: On-Premise AI Deployment on Your Own Servers
description: 'On-premise AI: local models, private retrieval and containerised deployment on your servers, so data stays inside your network. Source code transferred.'
nav: On-premise AI
h1: 'On-premise AI: your models, your servers, your data'
sub: 'We deploy AI systems on infrastructure you control: local models, private document search and an interface for your team. Data does not go to an external AI provider at any step.'
service:
  name: 'On-premise AI: your models, your servers, your data'
  type: On-premise AI
updated: '2026-12-03'
faq:
- q: What does on-premise AI mean?
  a: The model, the retrieval layer and the application run on servers you own or control. Your data is not sent to an external AI provider for processing.
- q: Are local models good enough?
  a: For many business tasks such as document search, summaries and drafting, open-weight models work well. We test on your own documents against an agreed golden set before launch, instead of relying on general benchmarks.
- q: What is the timeline?
  a: Audit and backlog take about a week. A first deployed automation takes 2 to 4 weeks, and on-premise deployments add 1 to 2 weeks for infrastructure. Timelines are agreed before work begins.
- q: Do we get the source code?
  a: Yes. Source code, documentation and the runbook are transferred to you, so your team can maintain and extend the system.
- q: Does this make us compliant?
  a: It supports compliance by keeping data inside your perimeter. Whether your overall setup meets a specific regulation is a question for your legal and security advisers.
related:
- page: ai-agents
  note: For chat, voice and workflows
- page: ai-product-management
  note: For scope, evaluation and rollout
- page: white-label
  note: To offer on-premise AI under your brand
- page: product-audit
  note: To find the best first use case
---

## When cloud AI is the wrong choice

When you use a cloud AI service, your data is processed on the provider's infrastructure under its terms. For many businesses that is acceptable. It may not be for client documents, patient records, financial data or internal research.

Private cloud keeps data in your tenant but still depends on the provider. On-premise keeps the model, the data and the processing on hardware you own.

## Where it is used

- Legal and professional services: contract analysis and document search under client confidentiality.
- Healthcare: summaries and search over records that must not leave the organisation.
- Finance: document processing and compliance support on internal data.
- Any company: an internal knowledge assistant over your own documentation.
- Industry and operations: reports and anomaly detection on production data, including networks without internet access.
- Public sector: internal tools where data stays under the organisation's own control.

Compliance depends on your whole setup, not on one component. We design for your requirements and your lawyers confirm that they are met.

## What we deploy

- Models: open-weight models of different sizes, served locally, for example with Ollama or vLLM. The choice depends on your task and hardware.
- Retrieval: private document ingestion and search over PDF, Word and structured data, with a local vector store.
- Application: an interface and API for your team, with single sign-on and role-based access where needed.
- Operations: containers, local monitoring and logs with no external sink, model versioning and rollback, and a runbook.

## What hardware you need

We assess what you already have before recommending anything. These are indicative tiers, confirmed by testing on your workload:

- Entry: a single workstation-class GPU, running smaller models in compressed form for a limited number of users.
- Production: a server with one or two data-centre GPUs, running mid-size models for many users with low latency.
- High throughput or air-gapped: multi-GPU or large-memory CPU servers for the biggest models or isolated networks.

New hardware is recommended only when the task needs it.

## How we deploy

1. **Assess** Hardware, network and compliance requirements. The stack follows from what you have.
2. **Design** An architecture document approved before any code is written.
3. **Build and test** A staging environment that mirrors production, with benchmarks and a security review.
4. **Install** Containerised deployment on your infrastructure. On-premise work adds 1 to 2 weeks for infrastructure, on top of the 2 to 4 weeks for a first deployed automation.
5. **Hand over** Documentation, runbook and training. Source code is transferred to you.

## Who this is for

- Organisations with rules or contracts that restrict where data may be processed.
- Teams that want to avoid dependence on one AI provider.

It is not the right fit if cloud AI is acceptable for your data and speed of start matters most. Then a cloud setup is cheaper and faster, and we say so.

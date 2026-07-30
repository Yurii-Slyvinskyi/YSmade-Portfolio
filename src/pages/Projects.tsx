import { type MouseEvent, useState } from "react";

type Project = {
  title: string;
  githubUrl: string;
  description: string;
  stack: string;
  built: string[];
  impact?: string[];
  why: string;
};

const projects: Project[] = [
  {
    title: "ai government assistant",
    githubUrl: "https://github.com/Yurii-Slyvinskyi/AI-Government-Assistant",
    description:
      "rag assistant for alberta government services - ask in natural language, get answers grounded in indexed alberta.ca pages and pdfs, with the sources to prove it.",
    stack:
      "fastapi (microservices), react + vite, openai api, qdrant, redis, celery + beat, sqlite, docker compose, pytest + ruff, github actions",
    built: [
      "four fastapi microservices - assistant, embedding, vector search, and ingestor - plus celery workers, each with /health and /ready endpoints, docker healthchecks, and bounded retry/backoff between services.",
      "an automated ingestion pipeline: sitemap discovery, html/pdf extraction, url normalization, deduplication, and sha-256 incremental indexing so unchanged pages are never re-fetched or re-embedded.",
      "retrieval tuned for answer quality: overlapping chunks, configurable top_k and score thresholds, and per-url duplicate limits; qdrant payloads carry real chunk text and metadata, powering both llm prompts and frontend source cards.",
      "history-aware follow-ups: redis session memory plus backend query rewriting that turns vague follow-up questions into standalone retrieval queries.",
      "grounding by design: every answer ships with verifiable source cards (url, snippet, source type, retrieval metadata), and off-topic questions get an honest \"outside indexed scope\" response instead of a fabricated answer.",
      "operational visibility: a data pipeline dashboard tracking queued / processing / ingested / unchanged / failed pages, with per-service pytest suites, ruff, npm audit, and a docker smoke test in ci.",
    ],
    why:
      "most rag demos are a chat window over an api call. this is the whole system - ingestion, embeddings, retrieval, session memory, grounding, and operations - shaped the way a production service is.",
  },
  {
    title: "hello sam! - ai maintenance phone agent",
    githubUrl: "https://github.com/Yurii-Slyvinskyi/Hello-SAM-Public",
    description:
      "residents call, describe a maintenance problem in plain language, and the backend turns the conversation into a structured, prioritized ticket - built and piloted with real property managers in 2 weeks.",
    stack:
      "django rest framework, postgresql, celery, redis, retell ai, twilio, postmark, docker, gunicorn, github actions, sentry",
    built: [
      "voice intake with retell ai over a django backend: natural conversations become structured maintenance requests; one agent serves multiple buildings via called-number routing, with dynamic transfers to the right building office for urgent or human-requested calls.",
      "a backend that owns the critical decisions instead of trusting the model: independent priority verification that can override the ai, call_id idempotency against duplicate webhooks, e.164 phone validation, and signature/token authentication on every entry point.",
      "async notification delivery (celery/redis - twilio sms, postmark email) with an explicit pending -> processing -> sent/failed state machine, duplicate-notification protection, and admin-driven retries.",
      "operations built in: django admin views for buildings, tickets, call logs, and notification logs; sentry monitoring; pytest coverage of security, idempotency, priority, and delivery states; ci on every push.",
    ],
    why:
      "voice ai fails in boring ways - duplicate webhooks, unverified priorities, silently lost notifications. this project is about making an llm agent safe to put on a real phone line: every ai decision is verified, every failure is visible, every retry is safe.",
  },
  {
    title: "ec-veece production crm",
    githubUrl: "https://github.com/Yurii-Slyvinskyi/EC-VEECE-Production-CRM",
    description:
      "the crm my agency ran its daily operations on — 24/7 for over a year. projects, finance, payroll, chat, and client operations under strict company-level isolation. published as a public version, with client data and secrets removed.",
    stack:
      "django rest framework, react + typescript, postgresql, redis, celery, django channels, stripe, docker, nginx, github actions",
    built: [
      "multi-tenant architecture with company-level data isolation and role-based workflows: managers, workers, and clients each operate strictly within their own company's projects, payments, salaries, reports, and progress.",
      "a full operations suite: projects, teams, worklogs, finance, notifications, client reviews, file storage, and real-time internal chat over websockets (django channels).",
      "payments and automation: stripe checkout + webhooks, async celery jobs, redis caching, and automated reporting.",
      "performance work that showed up in the numbers: sql query optimization, caching, and api architecture changes that cut backend response times by 60%+.",
      "production-style infrastructure: docker, nginx, github actions ci, and pytest / vitest / playwright test suites.",
    ],
    impact: [
      "powered real agency operations 24/7 for 1+ year.",
      "supported $300k+ in client ad spend, 100+ projects, and a 10+ person team.",
      "cut administrative workload by 30% and order-processing time by 2x.",
      "replaced $10,000+/year of external software and services.",
    ],
    why:
      "this isn't a demo crm — it's the system my agency actually ran on, with everything that implies: permissions, tenant isolation, payments, async jobs, and keeping it all alive in production.",
  },
];

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-5 text-base font-semibold text-app-text md:text-lg">
      <p>{label}</p>
      <span className="h-px flex-1 bg-app-muted/40" />
    </div>
  );
}

function ProjectSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mt-8">
      <p className="text-sm font-semibold text-app-text md:text-base">{label}</p>
      <div className="mt-3">{children}</div>
    </div>
  );
}

function ProjectItem({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  const detailsId = `${project.title.replaceAll(" ", "-")}-details`;
  const toggleDetails = () => setOpen((value) => !value);

  const handleArticleClick = (event: MouseEvent<HTMLElement>) => {
    if (
      window.matchMedia("(min-width: 768px)").matches ||
      (event.target as Element).closest("a, button")
    ) {
      return;
    }

    toggleDetails();
  };

  return (
    <article
      className="cursor-pointer pb-2 last:pb-0 md:cursor-auto"
      onClick={handleArticleClick}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <h1 className="text-lg font-medium leading-tight md:text-2xl md:font-normal">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-app-text transition-colors hover:text-app-accent"
            >
              {project.title}
            </a>
          </h1>
          <p className="mt-4 text-sm leading-6 text-app-text md:text-base md:leading-7">
            {project.description}
          </p>
          <p className="mt-4 text-[13px] leading-5 text-app-muted md:text-base md:leading-7">
            stack: {project.stack}
          </p>
        </div>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={detailsId}
          aria-label={`${open ? "collapse" : "expand"} ${project.title}`}
          className="mt-0.5 flex size-7 shrink-0 items-center justify-center text-lg leading-none text-app-muted transition-colors hover:text-app-accent focus:outline-none focus-visible:text-app-accent"
          onClick={toggleDetails}
        >
          {open ? "-" : "+"}
        </button>
      </div>

      {open && (
        <div id={detailsId}>
          <ProjectSection label="what i built">
            <ul className="grid list-disc gap-4 pl-5 text-sm leading-6 text-app-text marker:text-app-muted md:text-base md:leading-7">
              {project.built.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </ProjectSection>

          {project.impact && (
            <ProjectSection label="impact">
              <ul className="grid list-disc gap-4 pl-5 text-sm leading-6 text-app-text marker:text-app-muted md:text-base md:leading-7">
                {project.impact.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </ProjectSection>
          )}

          <ProjectSection label="why it matters">
            <p className="text-sm leading-6 text-app-text md:text-base md:leading-7">
              {project.why}
            </p>
          </ProjectSection>
        </div>
      )}

      <div className="mt-8 flex items-center gap-4 text-[13px] text-app-muted md:text-base">
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="transition-colors hover:text-app-accent"
        >
          [ github ]
        </a>
        <span className="h-px flex-1 bg-app-muted/40" />
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="min-h-[calc(100vh-14rem)] pb-12 pt-6 md:py-12">
      <div className="grid max-w-2xl gap-14">
        <SectionHeading label="PROJECTS" />

        {projects.map((project) => (
          <ProjectItem key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

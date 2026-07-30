import { type MouseEvent, useState } from "react";
import { Link } from "react-router";
import { copyText } from "../utils/clipboard";

const emailAddress = "yurii@ysmade.com";

type ExperienceEntry = {
  id: string;
  role: string;
  company: string;
  companyUrl?: string;
  dates: string;
  location: string;
  summary: string;
  bullets: string[];
};

const experienceEntries: ExperienceEntry[] = [
  {
    id: "hello-sam",
    role: "founder & software engineer",
    company: "hello sam!",
    companyUrl: "https://www.linkedin.com/company/125353981",
    dates: "may 2026 - jun 2026",
    location: "edmonton, ab",
    summary:
      "ai phone agent turning apartment-maintenance calls into structured, prioritized tickets - idea to live pilots in two weeks.",
    bullets: [
      "built the voice intake with retell ai, django rest framework, and postgresql, turning resident calls into structured maintenance tickets with multi-building routing and emergency escalation.",
      "made the backend - not the model - the source of truth: because a misclassified emergency could go unanswered, priority was re-verified server-side and every webhook processed idempotently.",
      "tested the system on real calls with property managers, incorporated pilot feedback, and wound the product down when the local market proved too slow for this category of ai automation.",
    ],
  },
  {
    id: "ec-veece",
    role: "founder & software engineer",
    company: "ec-veece",
    companyUrl: "https://www.linkedin.com/company/98999867",
    dates: "jul 2024 - nov 2025",
    location: "edmonton, ab / remote",
    summary:
      "the digital agency i founded ran its daily operations on this production crm 24/7 for over a year.",
    bullets: [
      "architected and operated it end to end - one system supporting 100+ projects, a 10+ person team, and $300k+ in client ad spend.",
      "enforced company-level data isolation and role-based access across projects, finance, payroll, chat, files, and reporting, eliminating $10k+/year in third-party saas costs.",
      "cut backend api response times by 60%+ through sql optimization and redis caching, halving order-processing time and reducing administrative workload by 30%.",
    ],
  },
  {
    id: "upwork",
    role: "freelance software engineer",
    company: "upwork",
    dates: "sep 2023 - jun 2024",
    location: "remote",
    summary:
      "delivered backend and full-stack systems for international clients - business automation, crm-style tools, and ai bots - owning scope, communication, and delivery end-to-end.",
    bullets: [],
  },
];

function SectionHeading({ label }: { label: string }) {
  return (
    <div className="flex max-w-2xl items-center gap-5 text-base font-semibold text-app-text md:text-lg">
      <p>{label}</p>
      <span className="h-px flex-1 bg-app-muted/40" />
    </div>
  );
}

function ExperienceItem({ entry }: { entry: ExperienceEntry }) {
  const [open, setOpen] = useState(false);
  const detailsId = `${entry.id}-details`;
  const toggleDetails = () => setOpen((value) => !value);

  const handleArticleClick = (event: MouseEvent<HTMLElement>) => {
    if (
      entry.bullets.length === 0 ||
      window.matchMedia("(min-width: 768px)").matches ||
      (event.target as Element).closest("a, button")
    ) {
      return;
    }

    toggleDetails();
  };

  return (
    <article
      className={`border-b border-app-border pb-6 last:border-b-0 last:pb-0 ${
        entry.bullets.length > 0 ? "cursor-pointer md:cursor-auto" : ""
      }`}
      onClick={handleArticleClick}
    >
      <div className="min-w-0">
        <div className="flex items-baseline justify-between gap-4 text-sm leading-6 text-app-text md:text-base md:leading-7">
          <h2 className="font-medium md:font-normal">{entry.role}</h2>
          <p className="whitespace-nowrap text-[13px] leading-5 md:text-base md:leading-7">
            {entry.dates}
          </p>
        </div>
        <div className="flex items-baseline justify-between gap-4 text-sm leading-6 text-app-muted md:text-base md:leading-7">
          {entry.companyUrl ? (
            <a
              href={entry.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-app-accent"
            >
              {entry.company}
            </a>
          ) : (
            <p>{entry.company}</p>
          )}
          <div className="flex items-baseline gap-3">
            <p className="whitespace-nowrap text-[13px] leading-5 md:text-base md:leading-7">
              {entry.location}
            </p>
            {entry.bullets.length > 0 && (
              <button
                type="button"
                aria-expanded={open}
                aria-controls={detailsId}
                aria-label={`${open ? "collapse" : "expand"} ${entry.company} experience`}
                className="flex size-7 shrink-0 items-center justify-center text-lg leading-none text-app-muted transition-colors hover:text-app-accent focus:outline-none focus-visible:text-app-accent md:hidden"
                onClick={toggleDetails}
              >
                {open ? "-" : "+"}
              </button>
            )}
          </div>
        </div>
      </div>
      <p className="mt-5 text-sm leading-6 text-app-text md:text-base md:leading-7">
        {entry.summary}
      </p>
      {entry.bullets.length > 0 && (
        <div id={detailsId} className={open ? "block" : "hidden md:block"}>
          <ul className="mt-5 grid list-disc gap-4 pl-5 text-sm leading-6 text-app-text marker:text-app-muted md:text-base md:leading-7">
            {entry.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
        </div>
      )}
    </article>
  );
}

export default function Experience() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    const didCopy = await copyText(emailAddress);

    if (!didCopy) {
      return;
    }

    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <section className="min-h-[calc(100vh-14rem)] pb-12 pt-6 md:py-12">
      <div className="grid max-w-2xl gap-14">
        <div>
          <h1 className="text-xl text-app-text md:text-4xl">
            yurii slyvinskyi
          </h1>
          <p className="mt-2 text-base text-app-muted md:text-lg">
            software engineer & applied ai
          </p>
          <p className="mt-3 flex flex-wrap items-center gap-4 text-sm text-app-muted md:text-base">
            <button
              type="button"
              onClick={copyEmail}
              className={`group relative inline-block text-left transition-colors focus:outline-none focus-visible:text-app-accent ${
                copied
                  ? "text-app-accent"
                  : "hover:text-app-accent"
              }`}
              aria-label={`copy ${emailAddress}`}
            >
              <span
                className={
                  copied
                    ? "opacity-0"
                    : "transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0"
                }
              >
                [ email ]
              </span>
              {copied && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap">
                  [ copied ]
                </span>
              )}
              {!copied && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 whitespace-nowrap text-right opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                  [ {emailAddress} ]
                </span>
              )}
            </button>
            <a
              href="https://www.linkedin.com/in/yurii-slyvinskyi-827831284/"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-app-accent"
            >
              [ linkedin ]
            </a>
            <a
              href="https://github.com/Yurii-Slyvinskyi"
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors hover:text-app-accent"
            >
              [ github ]
            </a>
            <Link
              to="/projects"
              className="transition-colors hover:text-app-accent"
            >
              [ portfolio ]
            </Link>
          </p>
        </div>
        <div>
          <SectionHeading label="EDUCATION" />
          <p className="mt-3 flex max-w-2xl items-baseline justify-between gap-4 text-sm leading-6 text-app-text md:text-base md:leading-7">
            <span>macewan university</span>
            <span className="whitespace-nowrap text-[13px] leading-5 md:text-base md:leading-7">
              2026 – 2030 (expected)
            </span>
          </p>
          <p className="mt-1 flex max-w-2xl items-baseline justify-between gap-4 text-sm leading-6 text-app-muted md:text-base md:leading-7">
            <span>b.sc. computer science</span>
            <span className="whitespace-nowrap text-[13px] leading-5 md:text-base md:leading-7">
              edmonton, ab
            </span>
          </p>
        </div>
        <div>
          <SectionHeading label="EXPERIENCE" />
          <div className="mt-3 grid max-w-2xl gap-6">
            {experienceEntries.map((entry) => (
              <ExperienceItem key={entry.id} entry={entry} />
            ))}
          </div>
          <span className="mt-6 block h-px max-w-2xl bg-app-muted/40" />
        </div>
      </div>
    </section>
  );
}

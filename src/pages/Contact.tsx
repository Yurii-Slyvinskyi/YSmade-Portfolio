import { useState } from "react";
import { copyText } from "../utils/clipboard";

const emailAddress = "yurii@ysmade.com";

const contactLinks = [
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/yurii-slyvinskyi-827831284/",
  },
  {
    label: "github",
    href: "https://github.com/Yurii-Slyvinskyi",
  },
];

export default function Contact() {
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
    <section className="flex min-h-[calc(100vh-14rem)] items-center">
      <div className="w-full max-w-2xl">
        <p className="max-w-2xl text-base leading-[1.55] text-app-text md:text-3xl md:leading-[1.45]">
          always open to interesting people, new ideas, and opportunities that
          push me to build, learn, and think bigger. if you're hiring, building
          something ambitious, or just have a problem worth talking about -
          reach out. i actually reply.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http") ? "noreferrer noopener" : undefined
              }
              className="inline-block py-2 text-sm lowercase text-app-muted transition-colors hover:text-app-accent md:text-lg"
            >
              {link.label}
            </a>
          ))}
          <button
            type="button"
            onClick={copyEmail}
            className={`group relative py-2 text-left text-sm lowercase transition-colors focus:outline-none focus-visible:text-app-accent md:text-lg ${
              copied
                ? "text-app-accent"
                : "text-app-muted hover:text-app-accent"
            }`}
            aria-label={`copy ${emailAddress}`}
          >
            <span className="transition-opacity group-hover:opacity-0 group-focus-visible:opacity-0">
              {copied ? "copied" : "email"}
            </span>
            <span className="absolute left-0 top-1/2 -translate-y-1/2 whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
              {copied ? "copied" : emailAddress}
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}

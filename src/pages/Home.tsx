export default function Home() {
  return (
    <section className="flex min-h-[calc(100vh-14rem)] items-center">
      <div>
        <p className="max-w-3xl text-base leading-[1.55] text-app-text md:text-3xl md:leading-[1.45]">
          i'm a software engineer and cs student who builds beyond the classroom.
          i founded a digital agency and built the crm it ran on — 24/7 for over
          a year, 100+ projects, a 10+ person team, $300k+ in client ad spend.
          then i took an ai phone agent from idea to live pilots with property
          managers in two weeks. i learn by chasing hard problems, weird ideas,
          and people who ship.
        </p>
        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
          <a
            href="https://docs.google.com/document/d/1aYwMYbEbMbDmVw0ncTXoscTOSckNsFdXvlMAAA8gA_w/edit?usp=sharing"
            target="_blank"
            rel="noreferrer noopener"
            className="py-2 text-sm lowercase text-app-muted transition-colors hover:text-app-accent md:text-lg"
          >
            see resume
          </a>
          <a
            href="https://docs.google.com/document/d/1aYwMYbEbMbDmVw0ncTXoscTOSckNsFdXvlMAAA8gA_w/export?format=pdf"
            className="py-2 text-sm lowercase text-app-muted transition-colors hover:text-app-accent md:text-lg"
          >
            <span className="md:hidden">open resume pdf</span>
            <span className="hidden md:inline">download resume</span>
          </a>
        </div>
      </div>
    </section>
  );
}

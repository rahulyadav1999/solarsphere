import Link from "next/link";

const features = [
  {
    number: "01",
    title: "Rooftop intelligence",
    description:
      "Understand your property's solar potential and explore how sunlight can work for you.",
    link: "Explore rooftop assessment",
    href: "#experience",
  },
  {
    number: "02",
    title: "Financial clarity",
    description:
      "Estimate installation costs, potential savings and long-term solar investment value.",
    link: "Explore financial planning",
    href: "#financial",
  },
  {
    number: "03",
    title: "Solar benefits",
    description:
      "Discover government subsidies, financing options and verified installation offers.",
    link: "Explore available benefits",
    href: "#benefits",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      {/* Navigation */}
      <header className="border-b border-[#E5E4DA]">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <Link href="/" className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#153D32] text-lg text-[#D5E66B]">
              ◉
            </span>
            <span className="text-xl font-semibold tracking-tight text-[#153D32]">
              SolarSphere
            </span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-[#525C54] md:flex">
            <a href="#experience" className="transition hover:text-[#153D32]">
              Rooftop assessment
            </a>
            <a href="#financial" className="transition hover:text-[#153D32]">
              Financial planning
            </a>
            <a href="#benefits" className="transition hover:text-[#153D32]">
              Benefits & offers
            </a>
          </div>

          <a
            href="#experience"
            className="rounded-full bg-[#153D32] px-5 py-3 text-sm font-medium text-white transition hover:bg-[#245B49]"
          >
            Get started <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-10 lg:py-28">
        <div>
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-[#D9DECC] px-4 py-2 text-xs font-medium tracking-wide text-[#45644F]">
            <span className="h-2 w-2 rounded-full bg-[#A9C94D]" />
            SOLAR INTELLIGENCE PLATFORM
          </div>

          <h1 className="max-w-3xl text-5xl font-medium leading-[1.08] tracking-[-0.055em] text-[#153D32] sm:text-6xl lg:text-7xl">
            Your rooftop has potential.
            <span className="text-[#8B9E43]">
              {" "}Let&apos;s understand it.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-[#747D75] sm:text-lg">
            Make informed solar decisions with intelligent rooftop
            assessment, financial planning and access to relevant
            government benefits.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#experience"
              className="rounded-full bg-[#153D32] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#245B49]"
            >
              Explore your solar potential ↗
            </a>
            <a
              href="#how-it-works"
              className="rounded-full border border-[#CFCFC2] px-7 py-4 text-sm font-medium text-[#153D32] transition hover:bg-white"
            >
              Discover how it works
            </a>
          </div>

          <div className="mt-14 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#E0DED3] pt-7 text-xs tracking-wide text-[#747D75]">
            <span>01 / Understand</span>
            <span>02 / Evaluate</span>
            <span>03 / Take action</span>
          </div>
        </div>

        {/* Original geometric visual */}
        <div className="relative flex min-h-[390px] items-center justify-center rounded-[2rem] bg-[#153D32] p-8 sm:min-h-[480px]">
          <div className="absolute right-8 top-8 text-xs tracking-[0.25em] text-[#C8D6B1]">
            SOLAR / 001
          </div>

          <div className="relative flex h-64 w-64 items-center justify-center rounded-full border border-[#78937B] sm:h-80 sm:w-80">
            <div className="absolute inset-5 rounded-full border border-dashed border-[#78937B]" />
            <div className="absolute inset-12 rounded-full border border-[#78937B]" />

            <div className="absolute -top-3 left-1/2 h-6 w-6 -translate-x-1/2 rounded-full bg-[#D5E66B] shadow-[0_0_35px_#D5E66B]" />

            <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#D5E66B] sm:h-40 sm:w-40">
              <span className="text-7xl font-light text-[#153D32] sm:text-8xl">
                ☼
              </span>
            </div>
          </div>

          <div className="absolute bottom-8 left-8">
            <p className="text-xs tracking-[0.2em] text-[#C8D6B1]">
              ENERGY BEGINS HERE
            </p>
            <p className="mt-2 text-xl font-medium text-white">
              See your potential.
            </p>
          </div>

          <div className="absolute right-8 top-1/2 text-right">
            <p className="text-xs text-[#C8D6B1]">01</p>
            <p className="mt-1 text-xs text-[#C8D6B1]">SUNLIGHT</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="experience"
        className="border-y border-[#E5E4DA] bg-[#EFEEE5] px-6 py-20 lg:px-10"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.2em] text-[#84934D]">
              THE SOLARSPHERE EXPERIENCE
            </p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-[#153D32] sm:text-4xl">
              Everything you need to make a smarter solar decision.
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {features.map((feature) => (
              <article
                key={feature.number}
                className="group flex min-h-64 flex-col rounded-2xl border border-[#DEDCCF] bg-[#F9F8F2] p-7 transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm text-[#84934D]">
                    {feature.number}
                  </span>
                  <span className="text-xl text-[#84934D]">↗</span>
                </div>

                <h3 className="mt-10 text-xl font-medium text-[#153D32]">
                  {feature.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#747D75]">
                  {feature.description}
                </p>

                <a
                  href={feature.href}
                  className="mt-auto pt-7 text-sm font-medium text-[#45644F] transition group-hover:text-[#153D32]"
                >
                  {feature.link} →
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Financial planning */}
      <section id="financial" className="px-6 py-24 lg:px-10">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#84934D]">
              FINANCIAL CLARITY
            </p>
            <h2 className="mt-5 text-4xl font-medium tracking-tight text-[#153D32] sm:text-5xl">
              Understand the numbers before making the investment.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#747D75]">
              Explore estimated installation costs, potential electricity
              savings and long-term financial benefits before committing
              to a solar system.
            </p>
            <a
              href="#benefits"
              className="mt-8 inline-flex rounded-full bg-[#153D32] px-7 py-4 text-sm font-medium text-white transition hover:bg-[#245B49]"
            >
              Explore financial benefits ↗
            </a>
          </div>

          <div className="rounded-3xl border border-[#E5E4DA] bg-white p-8">
            <p className="text-xs tracking-[0.15em] text-[#84934D]">
              YOUR SOLAR INVESTMENT
            </p>
            <div className="mt-8 space-y-6">
              {[
                ["Installation estimate", "Calculate"],
                ["Potential electricity savings", "Estimate"],
                ["Government subsidy", "Check eligibility"],
                ["Long-term returns", "Explore"],
              ].map(([label, action]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-4 border-b border-[#E5E4DA] pb-5"
                >
                  <span className="text-sm text-[#525C54]">{label}</span>
                  <span className="text-sm font-medium text-[#45644F]">
                    {action}
                  </span>
                </div>
              ))}
            </div>
            <p className="mt-6 text-xs leading-6 text-[#747D75]">
              Actual estimates will depend on your location, electricity
              usage, system capacity and applicable scheme eligibility.
            </p>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section
        id="benefits"
        className="bg-[#153D32] px-6 py-20 text-white lg:px-10"
      >
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-[#D5E66B]">
              SOLAR BENEFITS & MARKETPLACE
            </p>
            <h2 className="mt-5 max-w-2xl text-4xl font-medium tracking-tight sm:text-5xl">
              Don&apos;t miss the benefits available to you.
            </h2>
            <p className="mt-6 max-w-xl leading-8 text-[#D0DCD2]">
              Discover relevant government schemes, potential subsidies,
              financing options and verified installation offers.
            </p>
            <a
              href="https://pmsuryaghar.gov.in/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex rounded-full bg-[#D5E66B] px-7 py-4 text-sm font-semibold text-[#153D32] transition hover:bg-[#E2EF9A]"
            >
              Visit PM Surya Ghar portal ↗
            </a>
          </div>

          <div className="rounded-2xl border border-[#607D69] bg-[#204A3C] p-7">
            <p className="text-xs tracking-[0.15em] text-[#D5E66B]">
              GOVERNMENT BENEFITS
            </p>
            <h3 className="mt-5 text-2xl font-medium">
              PM Surya Ghar
            </h3>
            <p className="mt-3 text-sm leading-7 text-[#D0DCD2]">
              Explore the residential rooftop solar subsidy programme
              and check current application availability and eligibility.
            </p>
            <div className="mt-7 border-t border-[#607D69] pt-5 text-sm text-[#D5E66B]">
              Official information · Eligibility dependent
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-xs font-semibold tracking-[0.2em] text-[#84934D]">
            A CLEARER WAY FORWARD
          </p>
          <h2 className="mt-5 text-4xl font-medium tracking-tight text-[#153D32]">
            From curiosity to informed decisions.
          </h2>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              ["01", "Tell us about your property", "Start with your location, property details and electricity consumption."],
              ["02", "Explore your solar potential", "Understand estimated generation, installation costs and financial benefits."],
              ["03", "Discover your next steps", "Explore relevant schemes, financing and installation options."],
            ].map(([number, title, description]) => (
              <div key={number} className="border-t border-[#CFCFC2] pt-6">
                <p className="text-sm text-[#84934D]">{number}</p>
                <h3 className="mt-5 text-xl font-medium text-[#153D32]">
                  {title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-[#747D75]">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#E5E4DA] px-6 py-10 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <p className="text-lg font-semibold text-[#153D32]">
              SolarSphere
            </p>
            <p className="mt-2 text-xs text-[#747D75]">
              Understand your sunlight. Make smarter energy decisions.
            </p>
          </div>
          <div className="flex flex-wrap gap-6 text-xs text-[#747D75]">
            <a href="#experience" className="hover:text-[#153D32]">Assessment</a>
            <a href="#financial" className="hover:text-[#153D32]">Financial planning</a>
            <a href="#benefits" className="hover:text-[#153D32]">Benefits</a>
            <a href="https://pmsuryaghar.gov.in/" target="_blank" rel="noopener noreferrer" className="hover:text-[#153D32]">
              Official scheme portal
            </a>
          </div>
          <p className="text-xs text-[#747D75]">
            © {new Date().getFullYear()} SolarSphere
          </p>
        </div>
      </footer>
    </main>
  );
}


"use client";

import {
  Button,
  Card,
  CardContent,
  Chip,
} from "@heroui/react";

const services = [
  {
    icon: "shield",
    title: "Threat Detection",
    description:
      "Identify potential cyber threats before they become serious security problems.",
  },
  {
    icon: "lock",
    title: "Data Protection",
    description:
      "Keep your business data safe with advanced encryption and security systems.",
  },
  {
    icon: "scan",
    title: "Security Audits",
    description:
      "Find vulnerabilities in your infrastructure and strengthen your security.",
  },
  {
    icon: "network",
    title: "Network Security",
    description:
      "Protect your business network from unauthorized access and cyber attacks.",
  },
];

function Icon({ name, size = 24, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
  };

  const paths = {
    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),
    lock: (
      <>
        <rect x="3" y="11" width="18" height="11" rx="2" />
        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        <path d="M12 15v3" />
      </>
    ),
    scan: (
      <>
        <path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3" />
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v2m0 16v2M2 12h2m16 0h2" />
      </>
    ),
    network: (
      <>
        <rect x="9" y="2" width="6" height="6" rx="1" />
        <rect x="2" y="16" width="6" height="6" rx="1" />
        <rect x="16" y="16" width="6" height="6" rx="1" />
        <path d="M12 8v4m-7 4v-2h14v2" />
      </>
    ),
    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,
    check: <path d="m5 12 4 4L19 6" />,
  };

  return <svg {...common}>{paths[name] || paths.shield}</svg>;
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#070B17] text-white">

      {/* Background Effects */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-[450px] w-[450px] rounded-full bg-blue-600/10 blur-[140px] animate-pulse" />
        <div className="absolute -right-40 top-[400px] h-[500px] w-[500px] rounded-full bg-cyan-500/10 blur-[150px] animate-pulse" />
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.5) 1px, transparent 1px)",
            backgroundSize: "55px 55px",
          }}
        />
      </div>

      {/* Hero Section */}
      <section id="home" className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-6 pb-28 pt-20 lg:grid-cols-2 lg:px-10 lg:pt-28">

        <div>
          <Chip
            variant="bordered"
            className="mb-7 border-blue-400/30 bg-blue-500/10 text-blue-300"
            startContent={<span className="ml-2 h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />}
          >
            Next-Generation Cybersecurity
          </Chip>

          <h1 className="max-w-2xl text-5xl font-bold leading-[1.13] tracking-tight md:text-6xl lg:text-[68px]">
            Your Business.
            <br />
            Your Data.
            <br />
            <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
              Our Protection.
            </span>
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            Cyber threats never stop evolving. We help businesses stay one
            step ahead with intelligent security solutions, advanced threat
            detection, and complete data protection.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Button
              as="a"
              href="#contact"
              color="primary"
              size="lg"
              radius="full"
              className="bg-blue-600 px-8 font-semibold shadow-xl shadow-blue-600/25"
              endContent={<Icon name="arrow" size={18} />}
            >
              Secure Your Business
            </Button>

            <Button
              as="a"
              href="#services"
              variant="bordered"
              size="lg"
              radius="full"
              className="border-white/15 px-8 text-white"
            >
              Explore Services
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap gap-8 border-t border-white/10 pt-8">
            <div>
              <h3 className="text-3xl font-bold">24/7</h3>
              <p className="mt-1 text-sm text-gray-500">Security Monitoring</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">360°</h3>
              <p className="mt-1 text-sm text-gray-500">Protection Approach</p>
            </div>
            <div>
              <h3 className="text-3xl font-bold">AI</h3>
              <p className="mt-1 text-sm text-gray-500">Powered Detection</p>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-10 rounded-full bg-blue-500/20 blur-[100px]" />

          <div className="relative overflow-hidden rounded-[30px] border border-white/10 bg-[#10192D] p-3 shadow-2xl shadow-blue-950/50">
            <div className="relative overflow-hidden rounded-[23px]">
              <img
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=85"
                alt="Cybersecurity digital protection"
                className="h-[420px] w-full object-cover opacity-80 md:h-[510px]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07101F] via-transparent to-blue-900/20" />

              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-[#0B1425]/85 p-5 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-emerald-500/15 p-3 text-emerald-400">
                      <Icon name="shield" size={25} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold">System Protected</p>
                      <p className="mt-1 text-xs text-gray-400">All security systems operational</p>
                    </div>
                  </div>
                  <span className="h-3 w-3 rounded-full bg-emerald-400 shadow-[0_0_15px_#34d399]" />
                </div>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
                </div>
                <p className="mt-3 text-xs text-gray-500">Your digital world, protected.</p>
              </div>
            </div>
          </div>

          {/* Floating Icons */}
          <div className="absolute -left-7 top-20 animate-bounce rounded-2xl border border-blue-400/20 bg-[#111D32] p-4 text-blue-400 shadow-xl shadow-blue-950/50 [animation-duration:4s]">
            <Icon name="lock" size={28} />
          </div>

          <div className="absolute -right-5 top-1/3 animate-bounce rounded-2xl border border-cyan-400/20 bg-[#111D32] p-4 text-cyan-400 shadow-xl shadow-cyan-950/50 [animation-duration:5s]">
            <Icon name="scan" size={28} />
          </div>

          <div className="absolute -bottom-5 left-16 animate-bounce rounded-2xl border border-blue-400/20 bg-[#111D32] p-4 text-blue-300 shadow-xl [animation-duration:4.5s]">
            <Icon name="network" size={28} />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="relative z-10 border-y border-white/5 bg-[#0B1120]/80 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[4px] text-blue-400">
              What We Do
            </p>
            <h2 className="mt-4 text-4xl font-bold md:text-5xl">
              Security That Works
              <span className="text-blue-400"> For You.</span>
            </h2>
            <p className="mt-5 leading-7 text-gray-400">
              We provide everything your business needs to stay protected,
              secure, and ready for the digital future.
            </p>
          </div>

          <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <Card
                key={service.title}
                className="group border border-white/10 bg-[#111A2B]/80 shadow-xl shadow-black/20 transition duration-300 hover:-translate-y-2 hover:border-blue-400/40 hover:shadow-blue-950/40"
              >
                <CardContent className="gap-5 p-7">
                  <div className="w-fit rounded-2xl border border-blue-400/20 bg-blue-500/10 p-4 text-blue-400 transition group-hover:bg-blue-500 group-hover:text-white">
                    <Icon name={service.icon} size={29} />
                  </div>
                  <h3 className="text-xl font-semibold">{service.title}</h3>
                  <p className="text-sm leading-7 text-gray-400">
                    {service.description}
                  </p>
                  <a href="#contact" className="mt-2 flex items-center gap-2 text-sm font-semibold text-blue-400">
                    Learn More <Icon name="arrow" size={16} />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Business Benefits */}
      <section id="about" className="relative z-10 mx-auto grid max-w-7xl items-center gap-16 px-6 py-28 lg:grid-cols-2 lg:px-10">
        <div className="relative">
          <div className="absolute -inset-5 rounded-full bg-blue-600/10 blur-[90px]" />
          <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#152541] to-[#0B1120] p-8 shadow-2xl shadow-blue-950/30 md:p-12">
            <div className="flex items-center justify-between">
              <span className="text-sm font-semibold text-gray-300">Security Overview</span>
              <Chip size="sm" className="bg-emerald-500/10 text-emerald-400">Active</Chip>
            </div>

            <div className="my-12 flex justify-center">
              <div className="relative flex h-48 w-48 items-center justify-center rounded-full border border-blue-400/20 bg-blue-500/5 shadow-[0_0_70px_rgba(37,99,235,0.15)]">
                <div className="absolute inset-4 rounded-full border border-dashed border-cyan-400/30 animate-spin [animation-duration:20s]" />
                <div className="rounded-full bg-blue-500/15 p-8 text-blue-400">
                  <Icon name="shield" size={70} />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <p className="text-xs text-gray-500">Network Status</p>
                <p className="mt-2 font-semibold text-emerald-400">Protected</p>
              </div>
              <div className="rounded-xl border border-white/5 bg-white/[0.03] p-4">
                <p className="text-xs text-gray-500">Threat Monitoring</p>
                <p className="mt-2 font-semibold text-blue-400">Enabled</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-[4px] text-blue-400">
            Why Security Matters
          </p>
          <h2 className="mt-5 text-4xl font-bold leading-tight md:text-5xl">
            Let Your Business Grow.
            <span className="text-blue-400"> We&apos;ll Handle Security.</span>
          </h2>
          <p className="mt-6 leading-8 text-gray-400">
            Running a business is already challenging. Security risks should
            not be another thing to worry about. We help you protect your
            valuable information, maintain customer trust, and keep your
            operations running smoothly.
          </p>

          <div className="mt-8 space-y-5">
            {[
              "Reduce the risk of data breaches and cyber attacks.",
              "Protect sensitive customer and business information.",
              "Build customer trust through better security.",
              "Keep your business operations running smoothly.",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-1 rounded-full bg-blue-500/15 p-1 text-blue-400">
                  <Icon name="check" size={15} />
                </span>
                <p className="text-sm leading-6 text-gray-300">{item}</p>
              </div>
            ))}
          </div>

          <Button
            as="a"
            href="#contact"
            color="primary"
            radius="full"
            className="mt-10 bg-blue-600 px-8 font-semibold"
            endContent={<Icon name="arrow" size={17} />}
          >
            Discover Our Approach
          </Button>
        </div>
      </section>

      {/* CTA */}
      <section id="why-us" className="relative z-10 px-6 pb-24 lg:px-10">
        <div id="contact" className="mx-auto max-w-7xl overflow-hidden rounded-[30px] border border-blue-400/20 bg-gradient-to-r from-[#11264A] via-[#10203B] to-[#101A30] px-8 py-16 text-center shadow-2xl shadow-blue-950/30 md:px-16">
          <div className="absolute" />
          <p className="text-sm font-semibold uppercase tracking-[4px] text-cyan-300">
            Stay Ahead of Threats
          </p>
          <h2 className="mx-auto mt-5 max-w-3xl text-4xl font-bold leading-tight md:text-5xl">
            Don&apos;t Wait for a Cyber Attack to Take Security Seriously.
          </h2>
          <p className="mx-auto mt-6 max-w-xl leading-7 text-gray-300">
            Let&apos;s build a safer digital future for your business.
            Get in touch with our security experts today.
          </p>
          <Button
            color="primary"
            size="lg"
            radius="full"
            className="mt-9 bg-blue-500 px-9 font-semibold shadow-xl shadow-blue-500/20"
            endContent={<Icon name="arrow" size={18} />}
          >
            Get in Touch
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8 lg:px-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-sm text-gray-500 md:flex-row">
          <a href="#" className="flex items-center gap-2 text-lg font-bold text-white">
            <Icon name="shield" size={21} />
            Secure<span className="text-blue-400">Core.</span>
          </a>
          <p>© 2026 SecureCore. All rights reserved.</p>
          <p>Built for a safer digital world.</p>
        </div>
      </footer>

    </main>
  );
}

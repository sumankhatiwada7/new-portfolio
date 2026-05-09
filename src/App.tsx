import { type FormEvent, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiSend } from "react-icons/fi";
import { BackgroundEffects } from "./components/BackgroundEffects";
import { CursorGlow } from "./components/CursorGlow";
import { NavBar } from "./components/NavBar";
import { SectionHeading } from "./components/SectionHeading";
import {
  contactDetails,
  navItems,
  projectItems,
  serviceItems,
  skillItems,
  socialItems,
} from "./data/portfolio";

const revealTransition = {
  duration: 0.65,
  ease: [0.22, 1, 0.36, 1] as const,
};

export default function App() {
  const [activeSection, setActiveSection] = useState("home");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [submissionMessage, setSubmissionMessage] = useState("");

  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntry = entries.find((entry) => entry.isIntersecting);

        if (visibleEntry?.target.id) {
          setActiveSection(visibleEntry.target.id);
        }
      },
      {
        threshold: 0.2,
        rootMargin: "-35% 0px -45% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const subject = encodeURIComponent(`Portfolio inquiry from ${formState.name}`);
    const body = encodeURIComponent(
      `Name: ${formState.name}\nEmail: ${formState.email}\n\nMessage:\n${formState.message}`,
    );

    window.location.href = `mailto:hello@suman.dev?subject=${subject}&body=${body}`;
    setSubmissionMessage("Your email client should open with the message pre-filled.");
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-midnight text-cornsilk">
      <BackgroundEffects />
      <CursorGlow />
      <NavBar items={navItems} activeSection={activeSection} onNavigate={scrollToSection} />

      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <section id="home" className="relative">
          <div className="mx-auto flex min-h-screen max-w-5xl items-center px-6 pb-24 pt-32 text-center sm:pt-36 lg:px-8 lg:pt-32">
            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={revealTransition}
              className="relative z-10 mx-auto"
            >
              <span className="inline-flex items-center gap-3 rounded-full border border-gold/60 bg-cornsilk/12 px-4 py-2 text-xs font-semibold uppercase tracking-[0.35em] text-cornsilk shadow-soft">
                <span className="h-2.5 w-2.5 rounded-full bg-gold" />
                Full Stack Developer
              </span>

              <h1 className="mx-auto mt-8 max-w-4xl font-display text-5xl font-semibold leading-[1.05] text-cornsilk sm:text-6xl lg:text-7xl">
                Suman <span className="text-gradient">Khatiwada</span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-balance text-xl font-medium text-cornsilk/90 sm:text-2xl">
                Full stack developer building clean, modern web experiences.
              </p>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-cornsilk/75">
                I create polished interfaces, reliable APIs, and deployment-ready products.
              </p>

              <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
                <button
                  type="button"
                  onClick={() => scrollToSection("projects")}
                  className="btn-primary"
                >
                  View Projects
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection("contact")}
                  className="btn-secondary"
                >
                  Contact Me
                </button>
              </div>
            </motion.div>
          </div>
        </section>

        <motion.section
          id="about"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={revealTransition}
          className="relative py-24"
        >
          <div className="mx-auto max-w-3xl px-6 text-center lg:px-8">
            <SectionHeading
              eyebrow="About Me"
              title="I build clean, practical web products."
              description="I work across frontend and backend to create smooth interfaces, reliable APIs, and simple systems that are easy to use and maintain."
              align="center"
            />
          </div>
        </motion.section>

        <motion.section
          id="skills"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={revealTransition}
          className="relative py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Skills"
              title="A modern toolkit for frontend, backend, testing, and deployment."
              description="These are the technologies I use to craft scalable products with smooth interfaces, robust architecture, and a production-ready workflow."
              align="center"
            />

            <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {skillItems.map((skill, index) => {
                const Icon = skill.icon;

                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ ...revealTransition, delay: index * 0.04 }}
                    whileHover={{ y: -8, scale: 1.01 }}
                    className="glass-panel group p-6"
                  >
                    <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100">
                      <div className="h-full w-full bg-gradient-to-br from-gold/16 via-transparent to-sandy/16" />
                    </div>
                    <div className="relative">
                      <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-cornsilk/20 bg-regal/65 text-2xl shadow-soft transition duration-300 group-hover:border-gold/60">
                        <Icon style={{ color: skill.color }} />
                      </div>
                      <h3 className="mt-5 text-xl font-semibold text-cornsilk">{skill.name}</h3>
                      <p className="mt-3 text-sm leading-7 text-cornsilk/80">{skill.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="projects"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={revealTransition}
          className="relative py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Projects"
              title="Selected builds that showcase product thinking, modern UX, and scalable engineering."
              description="A mix of frontend polish, backend capability, and practical system design. Each project is presented as a strong portfolio-ready case study."
            />

            <div className="mt-14 grid gap-6 xl:grid-cols-2">
              {projectItems.map((project, index) => (
                <motion.article
                  key={project.name}
                  initial={{ opacity: 0, y: 32 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ ...revealTransition, delay: index * 0.08 }}
                  whileHover={{ y: -8 }}
                  className="glass-panel group p-8"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${project.accentClassName}`}
                  />
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gold/90">
                        {project.tag}
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold text-cornsilk">{project.name}</h3>
                    </div>
                    <span className="rounded-full border border-cornsilk/25 bg-cornsilk/12 px-3 py-1 text-xs uppercase tracking-[0.25em] text-cornsilk/85">
                      Featured
                    </span>
                  </div>

                  <p className="mt-6 text-base leading-8 text-cornsilk/80">{project.description}</p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-full border border-cornsilk/25 bg-cornsilk/12 px-3 py-2 text-xs font-medium uppercase tracking-[0.2em] text-cornsilk/85"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-wrap gap-3">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-secondary"
                    >
                      GitHub
                      <FiArrowUpRight className="text-base" />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="btn-primary"
                    >
                      Live Demo
                      <FiArrowUpRight className="text-base" />
                    </a>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="services"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={revealTransition}
          className="relative py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Services"
              title="What I do from idea to deployment."
              description="I help shape digital products across the full lifecycle: interface design, application logic, APIs, and release-ready delivery."
              align="center"
            />

            <div className="mt-14 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {serviceItems.map((service, index) => {
                const Icon = service.icon;

                return (
                  <motion.div
                    key={service.title}
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.18 }}
                    transition={{ ...revealTransition, delay: index * 0.06 }}
                    whileHover={{ y: -8 }}
                    className="glass-panel p-6"
                  >
                    <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-gold/35 to-sandy/35 text-2xl text-regal shadow-soft">
                      <Icon />
                    </div>
                    <h3 className="mt-6 text-xl font-semibold text-cornsilk">{service.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-cornsilk/80">{service.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.section>

        <motion.section
          id="contact"
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.18 }}
          transition={revealTransition}
          className="relative py-24"
        >
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s build something clean, modern, and memorable."
              description="If you have a product idea, freelance project, or collaboration in mind, send a message and let’s talk through it."
            />

            <div className="mt-12 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="glass-panel p-8 sm:p-10">
                <p className="text-2xl font-semibold text-cornsilk">Contact Me</p>
                <p className="mt-4 text-base leading-7 text-cornsilk/80">
                  I’m interested in thoughtful products, strong teams, and ambitious web
                  experiences that need both technical depth and visual polish.
                </p>

                <div className="mt-8 space-y-4">
                  {contactDetails.map((item) => {
                    const Icon = item.icon;

                    return (
                      <div
                        key={item.label}
                        className="flex items-center gap-4 rounded-2xl border border-cornsilk/20 bg-cornsilk/10 px-4 py-4"
                      >
                        <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-tomato/18 text-tomato shadow-soft">
                          <Icon />
                        </span>
                        <div>
                          <p className="text-sm text-cornsilk/75">{item.label}</p>
                          <p className="text-base font-medium text-cornsilk">{item.value}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  {socialItems.map((item) => {
                    const Icon = item.icon;

                    return (
                      <a
                        key={item.label}
                        href={item.href}
                        target="_blank"
                        rel="noreferrer"
                        className="btn-secondary"
                      >
                        <Icon className="text-base" />
                        {item.label}
                      </a>
                    );
                  })}
                </div>
              </div>

              <div className="glass-panel p-8 sm:p-10">
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 md:grid-cols-2">
                    <label className="block">
                      <span className="mb-3 block text-sm font-medium text-cornsilk/90">Name</span>
                      <input
                        type="text"
                        value={formState.name}
                        onChange={(event) =>
                          setFormState((current) => ({ ...current, name: event.target.value }))
                        }
                        placeholder="Your name"
                        required
                        className="input-field"
                      />
                    </label>

                    <label className="block">
                      <span className="mb-3 block text-sm font-medium text-cornsilk/90">Email</span>
                      <input
                        type="email"
                        value={formState.email}
                        onChange={(event) =>
                          setFormState((current) => ({ ...current, email: event.target.value }))
                        }
                        placeholder="you@example.com"
                        required
                        className="input-field"
                      />
                    </label>
                  </div>

                  <label className="block">
                    <span className="mb-3 block text-sm font-medium text-cornsilk/90">Message</span>
                    <textarea
                      value={formState.message}
                      onChange={(event) =>
                        setFormState((current) => ({ ...current, message: event.target.value }))
                      }
                      placeholder="Tell me about your project or idea..."
                      required
                      rows={6}
                      className="input-field resize-none"
                    />
                  </label>

                  <button type="submit" className="btn-primary">
                    Send Message
                    <FiSend className="text-base" />
                  </button>

                  {submissionMessage ? (
                    <p className="text-sm font-medium text-sandy">{submissionMessage}</p>
                  ) : null}
                </form>
              </div>
            </div>
          </div>
        </motion.section>
      </motion.main>

      <footer className="relative border-t border-cornsilk/20 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 text-sm text-cornsilk/75 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <p>
            © {new Date().getFullYear()} Suman Khatiwada.
          </p>
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="inline-flex items-center gap-2 text-sm font-medium text-gold transition hover:text-tomato"
          >
            Back to top
            <FiArrowUpRight />
          </button>
        </div>
      </footer>
    </div>
  );
}

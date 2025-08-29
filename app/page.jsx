
"use client";

import { useState } from "react";
import { motion } from "framer-motion";

// Brand palette
const brand = {
  bg: "#0e0e0e",
  text: "#f7f5f2",
  light: "#fffaf3",
  brown: "#C49A6C", // light brown primary
  brownDark: "#9E7E55",
};

// Simple inline SVG logo (modern monogram)
function SSBLogo({ size = 64 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="drop-shadow"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="8" y="8" width="112" height="112" rx="24" fill={brand.light} />
      <path
        d="M34 52c0-10 9-18 20-18h24c3 0 6 3 6 6s-3 6-6 6H54c-3 0-6 3-6 6s3 6 6 6h20c11 0 20 8 20 18s-9 18-20 18H50c-3 0-6-3-6-6s3-6 6-6h24c3 0 6-3 6-6s-3-6-6-6H54C43 70 34 62 34 52Z"
        fill={brand.brown}
      />
      {/* Subtle accent bar */}
      <path d="M28 28h72v6H28z" fill={brand.brownDark} opacity="0.35" />
    </svg>
  );
}

export default function Page() {
  const [open, setOpen] = useState(false);

  const nav = [
    { id: "services", label: "Services" },
    { id: "about", label: "About" },
    { id: "contact", label: "Contact" },
  ];

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen w-full" style={{ background: brand.bg, color: brand.text }}>
      {/* NAVBAR */}
      <header className="sticky top-0 z-40 backdrop-blur supports-[backdrop-filter]:bg-black/30 bg-black/40">
        <div className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SSBLogo size={40} />
            <span className="font-semibold tracking-wide text-lg" style={{ color: brand.brown }}>SSB Services</span>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            {nav.map((n) => (
              <button
                type="button"
                key={n.id}
                onClick={() => scrollTo(n.id)}
                className="hover:opacity-80 transition-opacity"
              >
                {n.label}
              </button>
            ))}
            <a
              href="mailto:SagerSmallBusinessServices@gmail.com"
              className="rounded-2xl px-4 py-2 font-medium"
              style={{ background: brand.brown, color: "#0b0b0b" }}
            >
              Get in touch
            </a>
          </nav>
          <button
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen(!open)}
          >
            <div className="w-6 h-[2px] mb-1" style={{ background: brand.text }} />
            <div className="w-6 h-[2px] mb-1" style={{ background: brand.text }} />
            <div className="w-6 h-[2px]" style={{ background: brand.text }} />
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-white/10">
            {nav.map((n) => (
              <button
                type="button"
                key={n.id}
                onClick={() => { setOpen(false); scrollTo(n.id); }}
                className="block w-full text-left px-6 py-3 hover:bg-white/5"
              >
                {n.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ background: `radial-gradient(600px 300px at 20% -10%, ${brand.brown}, transparent), radial-gradient(600px 300px at 80% -10%, ${brand.brownDark}, transparent)` }} />
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="grid md:grid-cols-[auto,1fr] items-center gap-8">
            <div className="flex items-center justify-center">
              <div className="rounded-3xl p-4 md:p-6 shadow-xl" style={{ background: brand.light }}>
                <SSBLogo size={120} />
              </div>
            </div>
            <div>
              <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                Small business help, <span style={{ color: brand.brown }}>without the headache</span>.
              </h1>
              <p className="mt-4 text-base md:text-lg text-white/80 max-w-2xl">
                At SSB Services, we partner with owners who want to focus on what they love while we optimize the rest—operations, costs, and scalable growth.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="#services" className="rounded-2xl px-5 py-2.5 font-medium border border-white/15 hover:bg-white/5">
                  Explore services
                </a>
                <a href="#contact" className="rounded-2xl px-5 py-2.5 font-medium" style={{ background: brand.brown, color: "#0b0b0b" }}>
                  Contact us
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="mx-auto max-w-6xl px-4 py-14 md:py-20">
        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-4xl font-semibold">What we do</h2>
          <p className="mt-2 text-white/70 max-w-2xl">Clear, practical improvements that free your time and move the bottom line.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 md:gap-8">
          <Card title="Expense Management" icon={<IconWallet />}>
            <ul className="space-y-2 text-sm md:text-base">
              <li>Identify cost-saving opportunities without sacrificing quality.</li>
              <li>Optimize budgets for long-term financial stability.</li>
            </ul>
          </Card>

          <Card title="Business Growth" icon={<IconArrowUpRight />}>
            <ul className="space-y-2 text-sm md:text-base">
              <li>Develop tailored strategies to scale your business.</li>
              <li>Expand market reach through innovative solutions.</li>
            </ul>
          </Card>

          <Card title="Process Optimization" icon={<IconSettings />}>
            <ul className="space-y-2 text-sm md:text-base">
              <li>Streamline workflows to improve efficiency.</li>
              <li>Eliminate redundancies that slow down operations.</li>
            </ul>
          </Card>

          <Card title="Client Engagement" icon={<IconUsers />}>
            <ul className="space-y-2 text-sm md:text-base">
              <li>Strengthen customer relationships with personalized strategies.</li>
              <li>Improve retention through enhanced customer experiences.</li>
            </ul>
          </Card>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-6xl px-4 pb-10 md:pb-16">
        <div className="rounded-3xl p-6 md:p-10 border border-white/10 bg-white/5">
          <h3 className="text-xl md:text-2xl font-semibold mb-3">How we work</h3>
          <p className="text-white/80 max-w-3xl">
            We start with a quick assessment of your current operations, then prioritize high-impact improvements. You’ll get clear recommendations, hands-on implementation support, and simple performance tracking—so changes stick and results show.
          </p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="mx-auto max-w-6xl px-4 pb-20">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-white/10 p-6 md:p-8 bg-white/5">
            <h4 className="text-lg md:text-xl font-semibold">Let’s make your business simpler</h4>
            <p className="mt-2 text-white/75">Reach out and we’ll respond within one business day.</p>
            <div className="mt-6 space-y-3 text-sm md:text-base">
              <p>
                <span className="opacity-80">Email: </span>
                <a href="mailto:SagerSmallBusinessServices@gmail.com" className="underline decoration-white/30 underline-offset-4 hover:opacity-80">
                  SagerSmallBusinessServices@gmail.com
                </a>
              </p>
              <p>
                <span className="opacity-80">Phone: </span>
                <a href="tel:2817051955" className="underline decoration-white/30 underline-offset-4 hover:opacity-80">
                  (281) 705-1955
                </a>
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 p-6 md:p-8 bg-white/5">
            <h4 className="text-lg md:text-xl font-semibold mb-4">Quick inquiry</h4>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10">
        <div className="mx-auto max-w-6xl px-4 py-8 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <SSBLogo size={28} />
            <span className="text-sm opacity-80">© {new Date().getFullYear()} SSB Services</span>
          </div>
          <div className="text-xs opacity-60">Built with a modern, minimalist design in light brown.</div>
        </div>
      </footer>
    </div>
  );
}

function Card({ title, icon, children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="rounded-3xl p-6 md:p-8 border border-white/10 bg-white/5 hover:bg-white/10 transition-colors"
    >
      <div className="flex items-center gap-3 mb-4">
        <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl" style={{ background: `${brand.brown}22`, color: brand.brown }}>
          {icon}
        </span>
        <h3 className="text-xl font-semibold">{title}</h3>
      </div>
      {children}
    </motion.div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState("idle");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sent");
  };

  if (status === "sent") {
    return (
      <div className="rounded-2xl p-4" style={{ background: `${brand.brown}22` }}>
        <p className="text-sm">
          Thanks, {form.name || "there"}! Your message is ready to send. Email us directly at{" "}
          <a href="mailto:SagerSmallBusinessServices@gmail.com" className="underline underline-offset-4">SagerSmallBusinessServices@gmail.com</a>
          {" "}and we’ll get back shortly.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <div className="grid md:grid-cols-2 gap-4">
        <Field label="Name">
          <input name="name" onChange={onChange} value={form.name} required className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 outline-none focus:ring-2" style={{ borderColor: `${brand.brown}55` }} />
        </Field>
        <Field label="Email">
          <input type="email" name="email" onChange={onChange} value={form.email} required className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 outline-none focus:ring-2" style={{ borderColor: `${brand.brown}55` }} />
        </Field>
      </div>
      <Field label="Message">
        <textarea name="message" onChange={onChange} value={form.message} rows={4} required className="w-full rounded-xl bg-black/30 border border-white/10 px-4 py-2.5 outline-none focus:ring-2" style={{ borderColor: `${brand.brown}55` }} />
      </Field>
      <button type="submit" className="rounded-2xl px-5 py-2.5 font-medium" style={{ background: brand.brown, color: "#0b0b0b" }}>Send</button>
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block opacity-80">{label}</span>
      {children}
    </label>
  );
}

// Minimal icon set (no external libraries)
function IconWallet() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M3 7a3 3 0 0 1 3-3h9a2 2 0 1 1 0 4H6a1 1 0 1 0 0 2h12a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7Zm15 6a1 1 0 1 0 0 2h2v-2h-2Z" />
    </svg>
  );
}
function IconArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M7 7h10v10h-2V9.414L7.707 16.707 6.293 15.293 13.586 8H7V7Z" />
    </svg>
  );
}
function IconSettings() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm8.94-2.94a7.985 7.985 0 0 0 0-2.12l-2.06-.34a6.01 6.01 0 0 0-1.02-1.76l1.23-1.7a8.033 8.033 0 0 0-1.5-1.5l-1.7 1.23c-.53-.43-1.12-.78-1.76-1.02l-.34-2.06a7.985 7.985 0 0 0-2.12 0l-.34 2.06c-.64.24-1.23.59-1.76 1.02l-1.7-1.23a8.033 8.033 0 0 0-1.5 1.5l1.23 1.7c-.43.53-.78 1.12-1.02 1.76l-2.06.34a7.985 7.985 0 0 0 0 2.12l2.06.34c.24.64.59 1.23 1.02 1.76l-1.23 1.7c.43.53.95 1.13 1.5 1.5l1.7-1.23c.53.43 1.12.78 1.76 1.02l.34 2.06c.7.08 1.42.08 2.12 0l.34-2.06c.64-.24 1.23-.59 1.76-1.02l1.7 1.23c.55-.44 1.07-.96 1.5-1.5l-1.23-1.7c.43-.53.78-1.12 1.02-1.76l2.06-.34Z" />
    </svg>
  );
}
function IconUsers() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 12a4 4 0 1 0-4-4 4 4 0 0 0 4 4Zm0 2c-4.418 0-8 2.239-8 5v1h16v-1c0-2.761-3.582-5-8-5Z" />
    </svg>
  );
}

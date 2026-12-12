import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Linkedin, Instagram, Menu, X, ArrowRight, Check, Eye, GitBranch, LineChart, Unplug } from "lucide-react";
const fundadorSrc = "/fundador-ka-lab.jpg";
const logoAsset = { url: '/logo.png' };


const LINKEDIN_URL = "https://www.linkedin.com/company/kalabgrowth";
const INSTAGRAM_URL = "https://www.instagram.com/kalabgrowth";

const navLinks = [
  { href: "#desafios", label: "Desafios" },
  { href: "#solucoes", label: "Soluções" },
  { href: "#como-trabalhamos", label: "Como trabalhamos" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Diagnóstico" },
];

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "KA LAB Growth | Consultoria de Growth & Revenue Strategy" },
      {
        name: "description",
        content:
          "Consultoria de Growth & Revenue Strategy para empresas B2B. Estruturamos estratégias de crescimento, geração de demanda, processos comerciais e previsibilidade de receita.",
      },
      {
        name: "keywords",
        content:
          "consultoria de growth, revenue strategy, revenue operations, revops, demand generation, sales strategy, go-to-market, consultoria b2b, previsibilidade de receita, KA LAB Growth",
      },
      { property: "og:title", content: "KA LAB Growth | Consultoria de Growth & Revenue Strategy" },
      {
        property: "og:description",
        content:
          "Consultoria de Growth & Revenue Strategy para empresas B2B. Estruturamos estratégias de crescimento, geração de demanda, processos comerciais e previsibilidade de receita.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: logoAsset.url },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "KA LAB Growth | Consultoria de Growth & Revenue Strategy" },
      {
        name: "twitter:description",
        content: "Consultoria de Growth & Revenue Strategy para empresas B2B. Estruturamos estratégias de crescimento, geração de demanda, processos comerciais e previsibilidade de receita.",
      },
      { name: "twitter:image", content: logoAsset.url },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "KA LAB Growth",
          description:
            "Consultoria de Growth & Revenue Strategy para empresas B2B. Estruturamos estratégias de crescimento, geração de demanda, processos comerciais e previsibilidade de receita.",
          url: "https://www.kalabgrowth.com",
          logo: logoAsset.url,
          areaServed: "BR",
          serviceType: ["Growth Strategy", "Revenue Operations", "Demand Generation", "Sales Strategy"],
        }),
      },
    ],
  }),
});

const problems = [
  { icon: Unplug, t: "Oportunidades que não avançam", d: "Marketing gera demanda, mas nem sempre ela se transforma em oportunidades comerciais." },
  { icon: GitBranch, t: "Processos desconectados", d: "Marketing, Vendas e Operações trabalham com objetivos e prioridades diferentes." },
  { icon: Eye, t: "Falta de visibilidade", d: "A empresa não possui clareza sobre seu pipeline, indicadores e gargalos comerciais." },
  { icon: LineChart, t: "Crescimento sem previsibilidade", d: "A tomada de decisão não está apoiada em processos e indicadores consistentes." },
];

const solutions = [
  {
    id: "growth-strategy", t: "Growth Strategy",
    d: "Estratégia de crescimento para empresas que precisam identificar oportunidades, definir prioridades e construir caminhos sustentáveis de expansão.",
    items: ["Definição e revisão de ICP", "Posicionamento e proposta de valor", "Go-to-Market Strategy", "Planejamento estratégico de crescimento"],
  },
  {
    id: "revenue-operations", t: "Revenue Operations",
    d: "Integração entre Marketing, Vendas e Operações para melhorar a eficiência, a visibilidade e a gestão da receita.",
    items: ["Estruturação de processos", "Organização de CRM e pipeline", "Indicadores e gestão de performance", "Integração entre áreas"],
  },
  {
    id: "demand-generation", t: "Demand Generation",
    d: "Estratégias para atrair, desenvolver e converter oportunidades alinhadas ao perfil de cliente ideal.",
    items: ["Estratégia de geração de demanda", "Inbound e Outbound", "Qualificação de oportunidades", "ABM como metodologia complementar, quando aplicável", "Planejamento de campanhas e canais"],
  },
  {
    id: "sales-strategy", t: "Sales Strategy",
    d: "Estruturação estratégica da operação comercial para melhorar produtividade, eficiência e capacidade de conversão.",
    items: ["Estruturação de processos comerciais", "Organização de etapas e cadências", "Estratégia de Pré-vendas e Vendas", "Gestão de pipeline e indicadores"],
  },
];

const steps = [
  { t: "Diagnosticar", d: "Entender o cenário, os desafios, os processos e as oportunidades." },
  { t: "Estruturar", d: "Definir prioridades, estratégias e caminhos de crescimento." },
  { t: "Priorizar", d: "Organizar iniciativas considerando impacto, viabilidade e objetivos comerciais." },
  { t: "Acompanhar", d: "Monitorar a evolução, avaliar resultados e ajustar as estratégias." },
];

const diffs = [
  "Visão integrada de Marketing, Vendas e Receita",
  "Estratégias conectadas à realidade operacional",
  "Decisões orientadas por dados e indicadores",
  "Priorização de iniciativas com potencial de impacto",
  "Abordagem consultiva e personalizada",
];

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* NAV */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/60">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href="#top" className="flex items-center" onClick={closeMenu} aria-label="KA LAB Growth">
            <img src={logoAsset.url} alt="KA LAB Growth" className="h-16 w-16 md:h-20 md:w-20 rounded-full object-contain" />
          </a>


          <ul className="hidden md:flex items-center gap-8 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="hover:text-gold transition">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-3">
            <SocialIcon href={LINKEDIN_URL} label="LinkedIn da KA LAB Growth">
              <Linkedin size={16} />
            </SocialIcon>
            <SocialIcon href={INSTAGRAM_URL} label="Instagram da KA LAB Growth">
              <Instagram size={16} />
            </SocialIcon>
            <a href="#contato" className="btn-gold rounded-full px-5 py-2 text-sm font-medium">
              Solicitar diagnóstico
            </a>
          </div>

          <button
            type="button"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/50 text-gold"
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {/* Mobile menu */}
        {menuOpen && (
          <div className="md:hidden border-t border-border/60 bg-background/95 backdrop-blur-md">
            <ul className="flex flex-col px-6 py-4 gap-1">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={closeMenu}
                    className="block py-3 text-base text-foreground hover:text-gold border-b border-border/40"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="flex items-center justify-between gap-3 px-6 pb-6">
              <div className="flex items-center gap-3">
                <SocialIcon href={LINKEDIN_URL} label="LinkedIn da KA LAB Growth">
                  <Linkedin size={16} />
                </SocialIcon>
                <SocialIcon href={INSTAGRAM_URL} label="Instagram da KA LAB Growth">
                  <Instagram size={16} />
                </SocialIcon>
              </div>
              <a
                href="#contato"
                onClick={closeMenu}
                className="btn-gold rounded-full px-5 py-2 text-sm font-medium"
              >
                Solicitar diagnóstico
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 opacity-60"
             style={{ background: "radial-gradient(ellipse at 20% 20%, oklch(0.78 0.14 85 / 20%), transparent 55%)" }} />
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 py-24 md:py-32 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.35em] text-gold">
              Consultoria de Growth &amp; Revenue Strategy
            </p>
            <h1 className="font-display text-5xl leading-[1.05] md:text-6xl lg:text-7xl">
              Crescimento não acontece por acaso.{" "}
              <span className="text-gold-gradient italic">É resultado de estratégia.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Ajudamos empresas a conectar Marketing, Vendas e Operações para construir estratégias de
              crescimento sustentáveis e maior previsibilidade de receita.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <a href="#contato" className="btn-gold rounded-full px-8 py-3 text-sm font-medium">
                Solicitar diagnóstico
              </a>
              <a
                href="#solucoes"
                className="rounded-full border border-gold/60 px-8 py-3 text-sm font-medium text-foreground hover:bg-gold/10 transition"
              >
                Conhecer nossas soluções
              </a>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div
              className="pointer-events-none absolute -inset-10 -z-10 blur-3xl opacity-30"
              style={{ background: "var(--gradient-gold)" }}
            />
            <figure className="relative w-full max-w-md lg:max-w-none">
              <div className="relative overflow-hidden rounded-[2rem] border border-gold/30 bg-card shadow-[0_30px_120px_-20px_rgba(212,175,55,0.35)]">
                <img
                  src={fundadorSrc}
                  alt="Fundador da KA LAB Growth"
                  className="aspect-[4/5] w-full object-cover object-[50%_18%] grayscale-[15%] contrast-105"
                  loading="eager"
                />
                {/* Fade inferior para integrar a foto ao fundo preto */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2"
                  style={{
                    background:
                      "linear-gradient(to top, var(--background) 4%, color-mix(in oklab, var(--background) 55%, transparent) 45%, transparent 85%)",
                  }}
                />
                {/* Traço dourado sutil */}
                <div className="pointer-events-none absolute inset-x-8 bottom-24 h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
                <figcaption className="absolute inset-x-0 bottom-0 p-8">
                  <p className="text-[0.65rem] uppercase tracking-[0.35em] text-gold">
                    Liderança KA LAB
                  </p>
                </figcaption>
              </div>
            </figure>
          </div>


        </div>
      </section>

      {/* DESAFIOS */}
      <section id="desafios" className="scroll-mt-28 border-t border-border/60 bg-card/40 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            <h2 className="font-display text-4xl leading-tight md:text-5xl">
              Sua empresa está crescendo, mas sua operação está preparada para{" "}
              <span className="text-gold-gradient">sustentar esse crescimento</span>?
            </h2>
            <div className="space-y-5 text-lg text-muted-foreground">
              <p>Crescer exige mais do que gerar leads ou aumentar o esforço comercial.</p>
              <p>É preciso ter clareza sobre onde estão as oportunidades, como Marketing e Vendas trabalham juntos e quais processos sustentam a geração de receita.</p>
              <p>Quando essas estruturas não estão conectadas, o crescimento perde eficiência, a operação acumula gargalos e as decisões passam a depender mais de percepção do que de dados.</p>
            </div>
          </div>
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map(({ icon: Icon, t, d }) => (
              <div key={t} className="border-gold-gradient rounded-2xl p-7 transition hover:-translate-y-1">
                <Icon className="text-gold" size={26} strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 font-display text-2xl">{t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SOLUÇÕES */}
      <section id="solucoes" className="scroll-mt-28 border-t border-border/60 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-xs uppercase tracking-[0.35em] text-gold">Soluções</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl leading-tight md:text-5xl">
            Estratégia, estrutura e direção para <span className="text-gold-gradient">acelerar seu crescimento</span>.
          </h2>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            Conectamos diferentes dimensões da operação empresarial para transformar desafios de
            crescimento em estratégias e planos de ação.
          </p>
          <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {solutions.map((s, i) => (
              <article key={s.id} id={s.id} className="group flex flex-col rounded-2xl border border-border bg-card p-7 transition hover:border-gold/60">
                <span className="font-display text-5xl leading-none text-gold/25">0{i + 1}</span>
                <h3 className="mt-5 font-display text-2xl text-gold">{s.t}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                <p className="mt-6 text-xs uppercase tracking-[0.2em] text-foreground/70">Atuação</p>
                <ul className="mt-3 flex-1 space-y-2 text-sm">
                  {s.items.map((it) => (
                    <li key={it} className="flex items-start gap-3">
                      <span className="mt-2 h-1 w-3 shrink-0 bg-gold" />
                      <span className="text-foreground/90">{it}</span>
                    </li>
                  ))}
                </ul>
                <a href="#contato" className="mt-8 inline-flex items-center gap-2 text-sm text-gold hover:underline">
                  Quero essa solução <ArrowRight size={14} aria-hidden />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* COMO TRABALHAMOS */}
      <section id="como-trabalhamos" className="scroll-mt-28 border-t border-border/60 bg-card/40 py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-3xl">
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Como trabalhamos</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">Estratégia conectada à <span className="text-gold-gradient">realidade do seu negócio</span>.</h2>
            <p className="mt-5 text-lg text-muted-foreground">Cada empresa possui desafios, estruturas e momentos de crescimento diferentes.</p>
            <p className="mt-3 text-lg text-muted-foreground">Por isso, nossa atuação começa com o entendimento do cenário atual, identificando gargalos e oportunidades para construir um direcionamento estratégico conectado aos objetivos do negócio.</p>
          </div>
          <ol className="mt-16 grid gap-10 md:grid-cols-4 md:gap-6">
            {steps.map((st, i) => (
              <li key={st.t} className="relative border-l border-gold/40 pl-6 md:border-l-0 md:border-t md:pl-0 md:pt-8">
                <span className="font-display text-4xl text-gold-gradient">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-3 font-display text-2xl">{st.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{st.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* DIFERENCIAIS */}
      <section id="diferenciais" className="scroll-mt-28 border-t border-border/60 py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-gold">Diferenciais</p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl">
              Mais do que recomendações. <span className="text-gold-gradient">Direcionamento estratégico</span> para decisões melhores.
            </h2>
          </div>
          <ul className="space-y-5">
            {diffs.map((d) => (
              <li key={d} className="flex items-start gap-4 border-b border-border/60 pb-5 text-lg">
                <Check className="mt-1 shrink-0 text-gold" size={20} aria-hidden />
                {d}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="scroll-mt-28 border-t border-border/60 py-24">
        <div className="mx-auto max-w-3xl px-6">
          <p className="text-xs uppercase tracking-[0.35em] text-gold text-center">Solicitar diagnóstico</p>
          <h2 className="mt-4 text-center font-display text-4xl md:text-5xl">
            Sua empresa está preparada para crescer com <span className="text-gold-gradient">mais previsibilidade</span>?
          </h2>
          <p className="mt-4 text-center text-muted-foreground">
            Vamos entender os desafios da sua operação e identificar oportunidades para estruturar o
            próximo estágio de crescimento.
          </p>

          <form
            className="mt-12 space-y-5 rounded-2xl border border-border bg-card p-8"
            onSubmit={async (e) => {
              e.preventDefault();
              const form = e.currentTarget as HTMLFormElement;
              const data = Object.fromEntries(new FormData(form).entries());
              setStatus("loading");
              setFeedback("");
              try {
                const res = await fetch("/api/contact", {
                  method: "POST",
                  headers: { "Content-Type": "application/json" },
                  body: JSON.stringify(data),
                });
                const body = (await res.json().catch(() => ({}))) as {
                  success?: boolean;
                  error?: string;
                };
                if (res.ok && body.success) {
                  form.reset();
                  setStatus("success");
                  setFeedback("Contato enviado com sucesso! Em breve retornaremos.");
                } else {
                  setStatus("error");
                  setFeedback(body.error ?? "Não foi possível enviar. Tente novamente.");
                }
              } catch {
                setStatus("error");
                setFeedback("Falha de conexão. Tente novamente.");
              }
            }}
          >
            <div className="grid gap-5 md:grid-cols-2">
              <Field label="Nome*" name="nome" required />
              <Field label="Sobrenome" name="sobrenome" />
              <Field label="Empresa*" name="empresa" required />
              <Field label="Email*" name="email" type="email" required />
              <Field label="Telefone" name="telefone" type="tel" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-muted-foreground">
                Qual produto tem mais interesse?*
              </label>
              <select
                name="produto"
                required
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:border-gold focus:outline-none"
              >
                <option value="">Selecione…</option>
                {solutions.map((s) => (
                  <option key={s.id}>{s.t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-2 block text-sm text-muted-foreground">
                Informações adicionais
              </label>
              <textarea
                name="mensagem"
                rows={4}
                className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:border-gold focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={status === "loading"}
              className="btn-gold w-full rounded-full py-3 text-sm font-medium disabled:opacity-60"
            >
              {status === "loading" ? "Enviando…" : "Solicitar diagnóstico"}
            </button>
            {feedback && (
              <p
                role="status"
                className={`text-center text-sm ${status === "success" ? "text-gold" : "text-destructive"}`}
              >
                {feedback}
              </p>
            )}
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 py-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 md:flex-row">
          <div className="flex items-center gap-3">
            <img src={logoAsset.url} alt="" className="h-9 w-9 rounded-full" />
            <span className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} KA LAB Growth. Todos os direitos reservados.
            </span>
          </div>

          <nav aria-label="Rodapé" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
            {navLinks.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-gold transition">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <SocialIcon href={LINKEDIN_URL} label="LinkedIn da KA LAB Growth">
              <Linkedin size={16} />
            </SocialIcon>
            <SocialIcon href={INSTAGRAM_URL} label="Instagram da KA LAB Growth">
              <Instagram size={16} />
            </SocialIcon>
          </div>
        </div>
      </footer>
    </div>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/50 text-gold hover:bg-gold hover:text-primary-foreground transition"
    >
      {children}
    </a>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm text-muted-foreground">{label}</label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full rounded-lg border border-border bg-background px-4 py-3 text-foreground focus:border-gold focus:outline-none"
      />
    </div>
  );
}


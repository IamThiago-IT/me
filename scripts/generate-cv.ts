/**
 * Gera um Currículo / Résumé em PDF (PT-BR + EN) unindo todas as informações do projeto `me`.
 *
 * Fontes:
 *  - Prisma: getSkills, getLanguages, getTimelineEntries, getCertificates, getCoverLetter, getFeaturedProjects
 *  - GitHub: getGithubProjects (repositórios públicos, não-fork)
 *  - Domínio: getCvFiles (arquivos de CV)
 *  - Perfil/contato hardcoded do projeto
 *
 * Saída (public/):
 *  - cv-ptbr.pdf  -> /cv-ptbr.pdf (baixado em /cv como Curriculo-PTBR.pdf)
 *  - cv-en.pdf    -> /cv-en.pdf   (baixado em /cv como Resume-EN.pdf)
 *
 * Uso: pnpm cv:generate  (ou: npx tsx scripts/generate-cv.ts)
 * Requer DATABASE_URL (.env/.env.local) e Chromium do Playwright (`npx playwright install chromium`).
 */
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright";

import { getCvFiles } from "@/domain/cv";
import { prisma } from "@/lib/db";
import {
  getCertificates,
  getCoverLetter,
  getFeaturedProjects,
  getLanguages,
  getSkills,
  getTimelineEntries,
} from "@/lib/db/queries";
import { getGithubProjects } from "@/lib/github";

/* ------------------------------ Types ------------------------------ */

type CvLocale = "pt-BR" | "en";

interface CvSkill {
  id: number;
  name: string;
  icon: string;
  order: number;
}

interface CvLanguage {
  id: number;
  namePt: string;
  nameEn: string;
  levelPt: string;
  levelEn: string;
  cefr: string;
  order: number;
}

interface CvTimelineProject {
  id: number;
  name: string;
  description: string;
  link: string;
  timelineEntryId: number;
  createdAt: Date;
}

interface CvTimelineEntry {
  id: number;
  type: string;
  title: string;
  company: string;
  companyUrl: string;
  period: string;
  description: string;
  skills: string[];
  projects: CvTimelineProject[];
  order: number;
  createdAt: Date;
}

interface CvCertificate {
  id: number;
  title: string;
  issuer: string;
  issuerUrl: string | null;
  description: string | null;
  credentialUrl: string | null;
  imageUrl: string | null;
  issuedAt: Date | null;
  expiresAt: Date | null;
  order: number;
  createdAt: Date;
  updatedAt: Date;
}

interface CvCoverLetter {
  id: number;
  contentPt: string;
  contentEn: string;
}

interface CvFeaturedProject {
  id: number;
  name: string;
  description: string;
  link: string;
  imageUrl: string | null;
  tags: string[];
  order: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

interface CvGithubProject {
  id: number;
  name: string;
  description: string | null;
  url: string;
  stars: number;
  language: string | null;
}

interface CvProfile {
  name: string;
  preferredName: string;
  rolePt: string;
  roleEn: string;
  locationPt: string;
  locationEn: string;
  email: string;
  website: string;
  github: string;
  linkedin: string;
  tabnews: string;
  summaryPt: string;
  summaryEn: string;
}

interface CvData {
  generatedAt: Date;
  profile: CvProfile;
  coverLetter: CvCoverLetter | null;
  skills: CvSkill[];
  languages: CvLanguage[];
  timeline: CvTimelineEntry[];
  certificates: CvCertificate[];
  featuredProjects: CvFeaturedProject[];
  githubProjects: CvGithubProject[];
  cvFiles: ReturnType<typeof getCvFiles>;
}

/* ------------------------------ Profile ------------------------------ */

const profile: CvProfile = {
  name: "Thiago",
  preferredName: "IamThiago",
  rolePt: "Desenvolvedor Full Stack",
  roleEn: "Full Stack Developer",
  locationPt: "Brasil",
  locationEn: "Brazil",
  email: "thiagodossantos315@gmail.com",
  website: "https://www.tabnews.com.br/IamThiagoIT",
  github: "https://github.com/IamThiago-IT",
  linkedin: "https://linkedin.com/in/IamThiago-IT",
  tabnews: "https://www.tabnews.com.br/IamThiagoIT",
  summaryPt:
    "Desenvolvedor Full Stack com experiência em React, Node.js e TypeScript. Foco em aplicações web performáticas, escaláveis e com ótima experiência de uso.",
  summaryEn:
    "Full-stack developer with experience in React, Node.js, and TypeScript. Focus on high-performance, scalable web applications and great user experience.",
};

/* ------------------------------ i18n labels ------------------------------ */

const labels: Record<CvLocale, Record<string, string>> = {
  "pt-BR": {
    resume: "Currículo",
    generated: "Gerado em",
    contact: "Contato",
    email: "E-mail",
    website: "Site",
    github: "GitHub",
    linkedin: "LinkedIn",
    tabnews: "TabNews",
    location: "Local",
    summary: "Resumo",
    coverLetter: "Carta de apresentação",
    skills: "Competências",
    languages: "Idiomas",
    experience: "Experiência profissional",
    education: "Formação",
    timeline: "Trajetória",
    projects: "Projetos",
    featuredProjects: "Projetos em destaque",
    githubProjects: "Projetos públicos (GitHub)",
    certificates: "Certificados e cursos",
    credential: "Credencial",
    issued: "Emitido",
    expires: "Validade",
    issuer: "Emissor",
    period: "Período",
    company: "Empresa / Instituição",
    skillsUsed: "Competências",
    stars: "estrelas",
    language: "Idioma",
    native: "Nativo",
    source: "Fonte",
    cvFiles: "Arquivos de CV",
    downloadPdf: "Baixar PDF",
    noDescription: "Sem descrição.",
  },
  en: {
    resume: "Résumé",
    generated: "Generated on",
    contact: "Contact",
    email: "Email",
    website: "Website",
    github: "GitHub",
    linkedin: "LinkedIn",
    tabnews: "TabNews",
    location: "Location",
    summary: "Summary",
    coverLetter: "Cover letter",
    skills: "Skills",
    languages: "Languages",
    experience: "Work experience",
    education: "Education",
    timeline: "Journey",
    projects: "Projects",
    featuredProjects: "Featured projects",
    githubProjects: "Public projects (GitHub)",
    certificates: "Certificates & courses",
    credential: "Credential",
    issued: "Issued",
    expires: "Expires",
    issuer: "Issuer",
    period: "Period",
    company: "Company / Institution",
    skillsUsed: "Skills",
    stars: "stars",
    language: "Language",
    native: "Native",
    source: "Source",
    cvFiles: "CV files",
    downloadPdf: "Download PDF",
    noDescription: "No description.",
  },
};

/* ------------------------------ Helpers ------------------------------ */

function escapeHtml(value: string | null | undefined): string {
  if (value == null) return "";
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(url: string | null | undefined): string {
  if (!url) return "";
  const trimmed = url.trim();
  if (/^(https?:|mailto:|\/|#)/i.test(trimmed)) return trimmed;
  return "";
}

function formatDate(value: Date | string | null | undefined, locale: CvLocale): string {
  if (!value) return "";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat(locale, { year: "numeric", month: "short", day: "numeric" }).format(date);
}

function paragraphs(value: string | null | undefined): string {
  const text = (value ?? "").trim();
  if (!text) return "";
  return text
    .split(/\n{2,}/)
    .map((block) => `<p>${escapeHtml(block).replace(/\n/g, "<br />")}</p>`)
    .join("\n");
}

async function safe<T>(promise: Promise<T>, fallback: T, name: string): Promise<T> {
  try {
    return await promise;
  } catch (error) {
    console.warn(`[generate-cv] Falha ao carregar ${name}; usando fallback.`, error);
    return fallback;
  }
}

/* ------------------------------ Data ------------------------------ */

async function getCvData(): Promise<CvData> {
  const [skills, languages, timeline, certificates, coverLetter, featuredProjects, githubProjects] =
    await Promise.all([
      safe<CvSkill[]>(getSkills() as Promise<CvSkill[]>, [], "skills"),
      safe<CvLanguage[]>(getLanguages() as Promise<CvLanguage[]>, [], "languages"),
      safe<CvTimelineEntry[]>(getTimelineEntries() as Promise<CvTimelineEntry[]>, [], "timeline"),
      safe<CvCertificate[]>(getCertificates() as Promise<CvCertificate[]>, [], "certificates"),
      safe<CvCoverLetter | null>(getCoverLetter() as Promise<CvCoverLetter | null>, null, "cover letter"),
      safe<CvFeaturedProject[]>(getFeaturedProjects() as Promise<CvFeaturedProject[]>, [], "featured projects"),
      safe<CvGithubProject[]>(getGithubProjects(1, 30), [], "github projects"),
    ]);

  return {
    generatedAt: new Date(),
    profile,
    coverLetter,
    skills,
    languages,
    timeline,
    certificates,
    featuredProjects,
    githubProjects,
    cvFiles: getCvFiles(),
  };
}

/* ------------------------------ Render ------------------------------ */

function renderTimeline(entries: CvTimelineEntry[], type: string, l: Record<string, string>, locale: CvLocale): string {
  const filtered = entries.filter((e) => e.type === type);
  if (filtered.length === 0) return `<p class="muted">${escapeHtml(l.noDescription)}</p>`;

  return filtered
    .map((e) => {
      const projects =
        e.projects.length > 0
          ? `<ul class="sublist">${e.projects
              .map(
                (p) =>
                  `<li><strong>${escapeHtml(p.name)}</strong>${p.description ? ` — ${escapeHtml(p.description)}` : ""}${
                    safeUrl(p.link) ? ` <a href="${escapeHtml(safeUrl(p.link))}">${escapeHtml(safeUrl(p.link))}</a>` : ""
                  }</li>`,
              )
              .join("")}</ul>`
          : "";

      const skills =
        e.skills.length > 0
          ? `<p class="tags">${escapeHtml(l.skillsUsed)}: ${e.skills.map((s) => escapeHtml(s)).join(", ")}</p>`
          : "";

      const company = safeUrl(e.companyUrl)
        ? `<a href="${escapeHtml(safeUrl(e.companyUrl))}">${escapeHtml(e.company)}</a>`
        : escapeHtml(e.company);

      return `<article class="entry">
  <div class="entry-head">
    <h3>${escapeHtml(e.title)}</h3>
    <span class="period">${escapeHtml(e.period)}</span>
  </div>
  <p class="meta"><strong>${escapeHtml(l.company)}:</strong> ${company}</p>
  ${paragraphs(e.description)}
  ${skills}
  ${projects}
</article>`;
    })
    .join("\n");
}

function renderCv(data: CvData, locale: CvLocale): string {
  const l = labels[locale];
  const isPt = locale === "pt-BR";
  const role = isPt ? data.profile.rolePt : data.profile.roleEn;
  const location = isPt ? data.profile.locationPt : data.profile.locationEn;
  const summary = isPt ? data.profile.summaryPt : data.profile.summaryEn;
  const cover = data.coverLetter ? (isPt ? data.coverLetter.contentPt : data.coverLetter.contentEn) : "";

  const skills =
    data.skills.length > 0
      ? `<ul class="columns">${data.skills.map((s) => `<li>${escapeHtml(s.name)}</li>`).join("")}</ul>`
      : `<p class="muted">${escapeHtml(l.noDescription)}</p>`;

  const languages =
    data.languages.length > 0
      ? `<ul>${data.languages
          .map((lang) => {
            const name = isPt ? lang.namePt : lang.nameEn;
            const level = isPt ? lang.levelPt : lang.levelEn;
            return `<li><strong>${escapeHtml(name)}</strong> — ${escapeHtml(level)}${
              lang.cefr ? ` <span class="badge">${escapeHtml(lang.cefr)}</span>` : ""
            }</li>`;
          })
          .join("")}</ul>`
      : `<p class="muted">${escapeHtml(l.noDescription)}</p>`;

  const certificates =
    data.certificates.length > 0
      ? `<ul>${data.certificates
          .map((c) => {
            const credential = safeUrl(c.credentialUrl)
              ? ` <a href="${escapeHtml(safeUrl(c.credentialUrl))}">${escapeHtml(l.credential)}</a>`
              : "";
            const issuer = safeUrl(c.issuerUrl)
              ? `<a href="${escapeHtml(safeUrl(c.issuerUrl))}">${escapeHtml(c.issuer)}</a>`
              : escapeHtml(c.issuer);
            const issued = formatDate(c.issuedAt, locale);
            const expires = formatDate(c.expiresAt, locale);
            return `<li>
  <strong>${escapeHtml(c.title)}</strong><br />
  <span class="meta">${escapeHtml(l.issuer)}: ${issuer}</span>${credential}<br />
  ${issued ? `<span class="meta">${escapeHtml(l.issued)}: ${escapeHtml(issued)}</span>` : ""}${expires ? ` <span class="meta">${escapeHtml(l.expires)}: ${escapeHtml(expires)}</span>` : ""}
  ${c.description ? `<p class="muted">${escapeHtml(c.description)}</p>` : ""}
</li>`;
          })
          .join("")}</ul>`
      : `<p class="muted">${escapeHtml(l.noDescription)}</p>`;

  const featured =
    data.featuredProjects.length > 0
      ? `<ul>${data.featuredProjects
          .map((p) => {
            const tags = p.tags.length > 0 ? `<span class="tags">${p.tags.map((t) => escapeHtml(t)).join(", ")}</span>` : "";
            return `<li>
  <strong>${safeUrl(p.link) ? `<a href="${escapeHtml(safeUrl(p.link))}">${escapeHtml(p.name)}</a>` : escapeHtml(p.name)}</strong>
  <p>${escapeHtml(p.description || l.noDescription)}</p>${tags}
</li>`;
          })
          .join("")}</ul>`
      : "";

  const github =
    data.githubProjects.length > 0
      ? `<ul>${data.githubProjects
          .map((p) => {
            const name = safeUrl(p.url) ? `<a href="${escapeHtml(safeUrl(p.url))}">${escapeHtml(p.name)}</a>` : escapeHtml(p.name);
            const meta = [p.language, `${p.stars} ${l.stars}`].filter(Boolean).join(" · ");
            return `<li><strong>${name}</strong>${meta ? ` <span class="meta">(${escapeHtml(meta)})</span>` : ""}${p.description ? `<p>${escapeHtml(p.description)}</p>` : ""}</li>`;
          })
          .join("")}</ul>`
      : "";

  const cvFiles =
    data.cvFiles.length > 0
      ? `<ul>${data.cvFiles
          .map((f) => `<li><a href="${escapeHtml(safeUrl(f.href))}">${escapeHtml(l.downloadPdf)} — ${escapeHtml(f.label)}</a></li>`)
          .join("")}</ul>`
      : "";

  return `<!doctype html>
<html lang="${isPt ? "pt-BR" : "en"}">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>${escapeHtml(data.profile.name)} — ${escapeHtml(l.resume)}</title>
<style>
  @page { size: A4; margin: 14mm; }
  :root { color-scheme: light; }
  * { box-sizing: border-box; }
  html, body { margin: 0; padding: 0; }
  body {
    font-family: -apple-system, BlinkMacSystemFont, "SF Pro Text", "Helvetica Neue", Arial, sans-serif;
    color: #111318; background: #fff; line-height: 1.5; font-size: 11pt;
    -webkit-print-color-adjust: exact; print-color-adjust: exact;
  }
  a { color: #0b5cff; text-decoration: none; }
  h1 { font-size: 24pt; margin: 0 0 2mm; letter-spacing: -0.02em; font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif; }
  h2 { font-size: 13pt; margin: 8mm 0 3mm; padding-bottom: 1.5mm; border-bottom: 0.4mm solid #111318; letter-spacing: -0.01em; break-after: avoid; }
  h3 { font-size: 11.5pt; margin: 0; letter-spacing: -0.01em; }
  p { margin: 0 0 2mm; }
  ul { margin: 0 0 2mm; padding-left: 5mm; }
  li { margin-bottom: 1.5mm; }
  .sublist { margin-top: 1.5mm; }
  .header { border-bottom: 0.6mm solid #111318; padding-bottom: 4mm; margin-bottom: 2mm; }
  .role { font-size: 12pt; color: #444; margin: 0 0 1mm; }
  .muted { color: #666; }
  .meta { color: #555; font-size: 10pt; }
  .period { color: #555; font-size: 10pt; white-space: nowrap; }
  .tags { color: #555; font-size: 10pt; }
  .badge { display: inline-block; border: 0.3mm solid #ccc; border-radius: 2mm; padding: 0 1.5mm; font-size: 9pt; color: #555; }
  .entry { break-inside: avoid; margin-bottom: 4mm; padding: 3mm; border: 0.3mm solid #e3e3e3; border-radius: 2mm; }
  .entry-head { display: flex; justify-content: space-between; gap: 4mm; align-items: baseline; }
  .columns { column-count: 2; column-gap: 8mm; }
  .columns li { break-inside: avoid; }
  .contact { font-size: 10pt; color: #333; display: flex; flex-wrap: wrap; gap: 1mm 5mm; }
  .footer { margin-top: 8mm; padding-top: 3mm; border-top: 0.3mm solid #ddd; font-size: 9pt; color: #777; }
  section { break-inside: avoid-page; }
</style>
</head>
<body>
  <header class="header">
    <h1>${escapeHtml(data.profile.name)}</h1>
    <p class="role">${escapeHtml(role)}</p>
    <p class="contact">
      <span><strong>${escapeHtml(l.location)}:</strong> ${escapeHtml(location)}</span>
      <span><strong>${escapeHtml(l.email)}:</strong> <a href="mailto:${escapeHtml(data.profile.email)}">${escapeHtml(data.profile.email)}</a></span>
      <span><strong>${escapeHtml(l.website)}:</strong> <a href="${escapeHtml(safeUrl(data.profile.website))}">${escapeHtml(data.profile.website)}</a></span>
      <span><strong>${escapeHtml(l.github)}:</strong> <a href="${escapeHtml(safeUrl(data.profile.github))}">${escapeHtml(data.profile.github)}</a></span>
      <span><strong>${escapeHtml(l.linkedin)}:</strong> <a href="${escapeHtml(safeUrl(data.profile.linkedin))}">${escapeHtml(data.profile.linkedin)}</a></span>
      <span><strong>${escapeHtml(l.tabnews)}:</strong> <a href="${escapeHtml(safeUrl(data.profile.tabnews))}">${escapeHtml(data.profile.tabnews)}</a></span>
    </p>
  </header>

  <section>
    <h2>${escapeHtml(l.summary)}</h2>
    <p>${escapeHtml(summary)}</p>
  </section>

  ${cover ? `<section><h2>${escapeHtml(l.coverLetter)}</h2>${paragraphs(cover)}</section>` : ""}

  <section>
    <h2>${escapeHtml(l.skills)}</h2>
    ${skills}
  </section>

  <section>
    <h2>${escapeHtml(l.languages)}</h2>
    ${languages}
  </section>

  <section>
    <h2>${escapeHtml(l.experience)}</h2>
    ${renderTimeline(data.timeline, "experience", l, locale)}
  </section>

  <section>
    <h2>${escapeHtml(l.education)}</h2>
    ${renderTimeline(data.timeline, "education", l, locale)}
  </section>

  ${featured ? `<section><h2>${escapeHtml(l.featuredProjects)}</h2>${featured}</section>` : ""}

  ${github ? `<section><h2>${escapeHtml(l.githubProjects)}</h2>${github}</section>` : ""}

  <section>
    <h2>${escapeHtml(l.certificates)}</h2>
    ${certificates}
  </section>

  ${cvFiles ? `<section><h2>${escapeHtml(l.cvFiles)}</h2>${cvFiles}</section>` : ""}

  <p class="footer">${escapeHtml(l.generated)} ${escapeHtml(formatDate(data.generatedAt, locale))} · ${escapeHtml(l.source)}: ${escapeHtml(data.profile.preferredName)}</p>
</body>
</html>`;
}

/* ------------------------------ PDF ------------------------------ */

async function renderPdf(html: string, outPath: string): Promise<void> {
  const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
  try {
    const page = await browser.newPage();
    await page.setContent(html, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });
    await page.pdf({
      path: outPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
      tagged: true,
      outline: true,
      margin: { top: "14mm", right: "14mm", bottom: "14mm", left: "14mm" },
    });
  } finally {
    await browser.close();
  }
}

/* ------------------------------ Main ------------------------------ */

async function main(): Promise<void> {
  const outDir = join(process.cwd(), "public");
  await mkdir(outDir, { recursive: true });

  const data = await getCvData();

  const targets: { locale: CvLocale; pdf: string; html: string }[] = [
    { locale: "pt-BR", pdf: "cv-ptbr.pdf", html: "cv-ptbr.html" },
    { locale: "en", pdf: "cv-en.pdf", html: "cv-en.html" },
  ];

  // Precisa desconectar o Prisma só depois de ler tudo.
  try {
    for (const target of targets) {
      const html = renderCv(data, target.locale);
      await writeFile(join(outDir, target.html), html, "utf8");
      await renderPdf(html, join(outDir, target.pdf));
      console.log(`[generate-cv] ${target.locale} -> public/${target.pdf} (+ ${target.html})`);
    }
  } finally {
    await prisma.$disconnect();
  }

  console.log(`[generate-cv] OK. ${data.skills.length} skills, ${data.timeline.length} timeline, ${data.certificates.length} certificates, ${data.featuredProjects.length} featured, ${data.githubProjects.length} github.`);
}

main().catch((error) => {
  console.error("[generate-cv] Erro:", error);
  process.exitCode = 1;
});

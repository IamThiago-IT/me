import { prisma } from "./index";
import { z } from "zod";

function uniqueBy<T>(items: T[], key: (item: T) => string): T[] {
  const seen = new Set<string>();

  return items.filter((item) => {
    const value = key(item);
    if (seen.has(value)) return false;
    seen.add(value);
    return true;
  });
}

// ─── Timeline ──────────────────────────────────────────────────
function parseSkills(raw: string): string[] {
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((skill): skill is string => typeof skill === "string");
  } catch {
    return [];
  }
}

function timelineProjectKey(project: { name: string; link: string }): string {
  return `${project.name.trim().toLowerCase()}|${project.link.trim().toLowerCase()}`;
}

function timelineEntryKey(entry: {
  type: string;
  title: string;
  company: string;
  companyUrl: string;
  period: string;
  description: string;
  skills: string[];
  projects: { name: string; link: string }[];
}): string {
  const skills = entry.skills.map((s) => s.trim().toLowerCase()).sort();
  const projects = entry.projects.map(timelineProjectKey).sort();
  return JSON.stringify([
    entry.type.trim().toLowerCase(),
    entry.title.trim().toLowerCase(),
    entry.company.trim().toLowerCase(),
    entry.companyUrl.trim().toLowerCase(),
    entry.period.trim().toLowerCase(),
    entry.description.trim().toLowerCase(),
    skills,
    projects,
  ]);
}

export async function getTimelineEntries() {
  const entries = await prisma.timelineEntry.findMany({
    // Order deterministically so dedup keeps the first occurrence.
    orderBy: [{ order: "asc" }, { id: "asc" }],
    include: { projects: true },
  });

  const parsed = entries.map((e) => ({
    ...e,
    skills: uniqueBy(parseSkills(e.skills), (skill) => skill.trim().toLowerCase()),
    projects: uniqueBy([...e.projects].sort((a, b) => a.id - b.id), timelineProjectKey),
  }));

  // Collapse exact duplicate entries (e.g. seed run more than once).
  return uniqueBy(parsed, timelineEntryKey);
}

// ─── Feedbacks ─────────────────────────────────────────────────
export async function getFeedbacks() {
  return prisma.feedback.findMany({ orderBy: { date: "desc" } });
}

// ─── Events ────────────────────────────────────────────────────
export async function getEvents() {
  const events = await prisma.event.findMany({ orderBy: { date: "desc" } });
  return events.map((e) => ({
    ...e,
    tags: e.tags ? (JSON.parse(e.tags) as string[]) : null,
  }));
}

// ─── Sponsors ──────────────────────────────────────────────────
export async function getSponsors() {
  return prisma.sponsor.findMany({
    orderBy: { id: "asc" },
    include: { codes: true },
  });
}

export async function getDiscountCodes() {
  return prisma.discountCode.findMany({ orderBy: { id: "asc" } });
}

// ─── Contract Templates ────────────────────────────────────────
export async function getContractTemplates() {
  return prisma.contractTemplate.findMany({ orderBy: { id: "asc" } });
}

// ─── Contracts ─────────────────────────────────────────────────
export async function getContracts() {
  // Minimização (LGPD Art. 6, III): não expor PII de clientes em listagens públicas.
  return prisma.contract.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      projectName: true,
      projectDescription: true,
      value: true,
      status: true,
      signedDate: true,
      contractNumber: true,
      createdAt: true,
    },
  });
}

const createContractSchema = z.object({
  clientName: z.string().min(1).max(200),
  clientDocument: z.string().min(11).max(20),
  clientEmail: z.string().email().max(255),
  clientPhone: z.string().max(30).optional(),
  projectName: z.string().min(1).max(200),
  projectDescription: z.string().min(1).max(5000),
  value: z.string().min(1).max(100),
  paymentTerms: z.string().min(1).max(2000),
  startDate: z.string().min(1).max(30),
  endDate: z.string().min(1).max(30),
  warranty: z.string().max(500).default(""),
  supportMonths: z.string().max(100).default(""),
});

type CreateContractInput = z.input<typeof createContractSchema>;

export async function createContract(data: CreateContractInput) {
  const parsed = createContractSchema.parse(data);
  const count = await prisma.contract.count();
  const contractNumber = `CTR-${new Date().getFullYear()}-${String(count + 1).padStart(3, "0")}`;
  const created = await prisma.contract.create({
    data: {
      ...parsed,
      clientPhone: parsed.clientPhone ?? "",
      status: "in_progress",
      signedDate: new Date().toISOString().split("T")[0],
      contractNumber,
    },
    select: {
      id: true,
      projectName: true,
      projectDescription: true,
      value: true,
      status: true,
      signedDate: true,
      contractNumber: true,
      createdAt: true,
    },
  });
  return created;
}

// ─── Services (from services schema) ───────────────────────────
// These use the services Prisma client, imported separately
export async function getServicesFromDb() {
  const { prisma: servicesPrisma } = await import("./services-index");
  return servicesPrisma.service.findMany({
    orderBy: { order: "asc" },
    include: { features: { orderBy: { order: "asc" } } },
  });
}

export async function getProcessStepsFromDb() {
  const { prisma: servicesPrisma } = await import("./services-index");
  return servicesPrisma.processStep.findMany({ orderBy: { order: "asc" } });
}

export async function getFaqItemsFromDb() {
  const { prisma: servicesPrisma } = await import("./services-index");
  return servicesPrisma.faqItem.findMany({ orderBy: { order: "asc" } });
}

// ─── Payment Methods ───────────────────────────────────────────
export async function getPaymentMethods() {
  return prisma.paymentMethod.findMany({ orderBy: { order: "asc" } });
}

// ─── About ─────────────────────────────────────────────────────
export async function getSkills() {
  const skills = await prisma.skill.findMany({ orderBy: { order: "asc" } });
  return uniqueBy(skills, (skill) => skill.name.trim().toLowerCase());
}

export async function getLanguages() {
  const languages = await prisma.language.findMany({ orderBy: { order: "asc" } });
  return uniqueBy(languages, (language) => `${language.namePt.trim().toLowerCase()}|${language.nameEn.trim().toLowerCase()}`);
}

// ─── Certificates ──────────────────────────────────────────────
export async function getCertificates() {
  const certificates = await prisma.certificate.findMany({ orderBy: { order: "asc" } });
  return uniqueBy(certificates, (certificate) => {
    const issuedAt = certificate.issuedAt?.toISOString().slice(0, 10) ?? "";
    return [
      certificate.title.trim().toLowerCase(),
      certificate.issuer.trim().toLowerCase(),
      certificate.credentialUrl?.trim().toLowerCase() ?? "",
      issuedAt,
    ].join("|");
  });
}

// ─── Cover Letter ──────────────────────────────────────────────
export async function getCoverLetter() {
  return prisma.coverLetter.findFirst();
}

// ─── Products ──────────────────────────────────────────────────
export async function getProducts() {
  return prisma.product.findMany({
    orderBy: [{ order: "asc" }, { id: "asc" }],
  });
}

// ─── Featured Projects ─────────────────────────────────────────
export async function getFeaturedProjects() {
  const projects = await prisma.featuredProject.findMany({
    where: { isActive: true },
    orderBy: { order: "asc" },
  });
  return projects.map((p) => ({
    ...p,
    tags: JSON.parse(p.tags) as string[],
  }));
}

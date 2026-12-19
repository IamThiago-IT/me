"use server";

import { headers } from "next/headers";
import { logAuditEvent } from "@/lib/security/audit";
import { checkRateLimit, getClientIpFromHeaders } from "@/lib/security/rate-limit";
import {
  getTimelineEntries,
  getFeedbacks,
  getEvents,
  getSponsors,
  getDiscountCodes,
  getContractTemplates,
  getContracts,
  getPaymentMethods,
  getSkills,
  getLanguages,
  getCertificates,
  getCoverLetter,
  getServicesFromDb,
  getProcessStepsFromDb,
  getFaqItemsFromDb,
  getFeaturedProjects,
  getProducts,
} from "./queries";
import { createContract as createContractQuery } from "./queries";

async function requireAdminForWrite() {
  const h = await headers();
  const ip = getClientIpFromHeaders(h);
  const rl = checkRateLimit({ key: `contracts-write:${ip}`, limit: 10, windowMs: 10 * 60 * 1000 });
  if (!rl.ok) {
    logAuditEvent({ action: "contracts.write", actor: ip, outcome: "blocked", metadata: { reason: "rate_limit" } });
    throw new Error("RATE_LIMITED");
  }

  const configured = process.env.ADMIN_DASHBOARD_TOKEN;
  if (!configured) {
    logAuditEvent({ action: "contracts.write", actor: ip, outcome: "blocked", metadata: { reason: "admin_token_not_configured" } });
    throw new Error("UNAUTHORIZED");
  }

  const provided = h.get("x-admin-token") || "";
  if (provided !== configured) {
    logAuditEvent({ action: "contracts.write", actor: ip, outcome: "blocked", metadata: { reason: "invalid_admin_token" } });
    throw new Error("UNAUTHORIZED");
  }

  return { ip };
}

export const fetchTimelineEntries = async () => getTimelineEntries();
export const fetchFeedbacks = async () => getFeedbacks();
export const fetchEvents = async () => getEvents();
export const fetchSponsors = async () => getSponsors();
export const fetchDiscountCodes = async () => getDiscountCodes();
export const fetchContractTemplates = async () => getContractTemplates();
export const fetchContracts = async () => {
  const h = await headers();
  const ip = getClientIpFromHeaders(h);
  logAuditEvent({ action: "contracts.list", actor: ip, outcome: "success", metadata: { minimized: true } });
  return getContracts();
};
export const fetchPaymentMethods = async () => getPaymentMethods();
export const fetchSkills = async () => getSkills();
export const fetchLanguages = async () => getLanguages();
export const fetchCertificates = async () => getCertificates();
export const fetchCoverLetter = async () => getCoverLetter();
export const fetchServicesFromDb = async () => getServicesFromDb();
export const fetchProcessStepsFromDb = async () => getProcessStepsFromDb();
export const fetchFaqItemsFromDb = async () => getFaqItemsFromDb();
export const fetchFeaturedProjects = async () => getFeaturedProjects();
export const fetchProducts = async () => getProducts();

export const createContractAction = async (data: Parameters<typeof createContractQuery>[0]) => {
  const { ip } = await requireAdminForWrite();
  const result = await createContractQuery(data);
  logAuditEvent({ action: "contracts.create", actor: ip, outcome: "success", metadata: { contractId: result.id } });
  return result;
};

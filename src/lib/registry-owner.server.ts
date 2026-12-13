import { useSession, setResponseHeader } from "@tanstack/react-start/server";
import records from "@/data/tourism-sites.json";
import retirements from "@/data/registry-retirements.json";
import reassignments from "@/data/registry-reassignments.json";

export async function passwordMatches(candidate: string, expected: string | undefined) {
  if (!expected || !candidate) return false;
  const hash = async (value: string) => new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value)));
  const [a, b] = await Promise.all([hash(candidate), hash(expected)]);
  let difference = 0;
  for (let i = 0; i < a.length; i++) difference |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return difference === 0;
}

async function ownerSession() {
  setResponseHeader("Cache-Control", "private, no-store");
  const password = process.env["REGISTRY_SESSION_SECRET"];
  if (!password || password.length < 32) return null;
  return useSession<{ owner?: boolean; credentialVersion?: string }>({
    name: "nataa-registry-owner", password, maxAge: 60 * 60 * 2,
    cookie: { httpOnly: true, secure: true, sameSite: "none", path: "/" },
  });
}
async function credentialVersion() {
  const password = process.env["REGISTRY_OWNER_PASSWORD"];
  if (!password) return null;
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(password));
  return Array.from(new Uint8Array(digest), byte => byte.toString(16).padStart(2, "0")).join("");
}
export async function unlockOwner(password: string) {
  if (!await passwordMatches(password, process.env["REGISTRY_OWNER_PASSWORD"])) return { success: false, error: "That password is not correct." };
  const session = await ownerSession();
  const version = await credentialVersion();
  if (!session || !version) return { success: false, error: "Private access is not configured yet." };
  await session.update({ owner: true, credentialVersion: version });
  return { success: true, error: null };
}
export async function lockOwner() {
  const session = await ownerSession();
  await session?.clear();
  return { success: true };
}
export async function readOwnerRegister() {
  const session = await ownerSession();
  const version = await credentialVersion();
  if (!session?.data.owner || !version || session.data.credentialVersion !== version) return { unlocked: false as const, slots: [] };
  const slots = [...retirements.map(item => {
    const previous = records.find(site => site.key === item.key);
    if (!previous) throw new Error("Missing permanent retirement record");
    const reusable = "vacant" in item && item.vacant === true;
    return { number: previous.number, registryId: previous.registryId, previousName: previous.title,
      classification: previous.classification, reusable, reason: item.reason,
      replacementName: records.find(site => site.key === item.replacementKey)?.title ?? "" };
  }), ...reassignments.map(item => ({ number: item.number, registryId: item.registryId, previousName: item.previousName,
    classification: item.classification, reusable: true, reason: item.reason,
    replacementName: `${item.previousName} · ${item.newRegistryId} · #${item.newNumber}` }))].sort((a, b) => a.number - b.number);
  return { unlocked: true as const, slots };
}

import { beforeEach, describe, expect, it, vi } from "vitest";
const state = vi.hoisted(() => ({ data: {} as { owner?: boolean; credentialVersion?: string } }));
vi.mock("@tanstack/react-start/server", () => ({
  setResponseHeader: vi.fn(),
  useSession: vi.fn(async () => ({ data: state.data,
    update: async (data: typeof state.data) => { state.data = data; },
    clear: async () => { state.data = {}; },
  })),
}));
import { lockOwner, passwordMatches, readOwnerRegister, unlockOwner } from "@/lib/registry-owner.server";
describe("private owner register", () => {
  beforeEach(() => {
    state.data = {};
    vi.stubEnv("REGISTRY_OWNER_PASSWORD", "test-owner-passphrase");
    vi.stubEnv("REGISTRY_SESSION_SECRET", "test-session-key-with-more-than-32-characters");
  });
  it("never returns records to an unauthenticated caller", async () => {
    expect(await readOwnerRegister()).toEqual({ unlocked: false, slots: [] });
  });
  it("rejects wrong or missing passwords", async () => {
    expect(await passwordMatches("", undefined)).toBe(false);
    expect((await unlockOwner("wrong-password")).success).toBe(false);
    expect(await readOwnerRegister()).toEqual({ unlocked: false, slots: [] });
  });
  it("returns all thirteen reusable slots and three protected retirements after unlock", async () => {
    expect((await unlockOwner("test-owner-passphrase")).success).toBe(true);
    const result = await readOwnerRegister();
    expect(result.unlocked).toBe(true);
    expect(result.slots.filter(slot => slot.reusable).map(slot => [slot.number, slot.classification])).toEqual([[16, "Gold"], [22, "Gold"], [28, "Gold"], [30, "Gold"], [65, "Gold"], [99, "Platinum"], [100, "Platinum"], [101, "Platinum"], [112, "Gold"], [130, "Gold"], [142, "Gold"], [159, "Platinum"], [180, "Gold"]]);
    expect(result.slots.filter(slot => !slot.reusable).map(slot => slot.number)).toEqual([56, 209, 210]);
    expect(result.slots.every(slot => slot.previousName && slot.registryId && slot.reason)).toBe(true);
  });
  it("removes access on lock", async () => {
    await unlockOwner("test-owner-passphrase");
    await lockOwner();
    expect(await readOwnerRegister()).toEqual({ unlocked: false, slots: [] });
  });
  it("invalidates existing sessions after password rotation", async () => {
    await unlockOwner("test-owner-passphrase");
    vi.stubEnv("REGISTRY_OWNER_PASSWORD", "changed-owner-passphrase");
    expect(await readOwnerRegister()).toEqual({ unlocked: false, slots: [] });
  });
});

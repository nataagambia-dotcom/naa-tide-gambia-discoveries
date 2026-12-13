import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const getOwnerRegister = createServerFn({ method: "GET" }).handler(async () => {
  const { readOwnerRegister } = await import("./registry-owner.server");
  return readOwnerRegister();
});
export const unlockOwnerRegister = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({ password: z.string().min(1).max(1024) }).parse(data))
  .handler(async ({ data }) => {
    const { unlockOwner } = await import("./registry-owner.server");
    return unlockOwner(data.password);
  });
export const lockOwnerRegister = createServerFn({ method: "POST" }).handler(async () => {
  const { lockOwner } = await import("./registry-owner.server");
  return lockOwner();
});

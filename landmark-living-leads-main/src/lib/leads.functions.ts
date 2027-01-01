import { createServerFn } from "@tanstack/react-start";

import { leadSchema } from "./lead-schema";
import { deliverLead } from "./leads.server";

export const sendLead = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => leadSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) return { delivered: true };
    return { delivered: await deliverLead(data) };
  });

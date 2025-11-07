import { logger, withAxiomBodyLog } from "@/lib/axiom/server";

export const POST = withAxiomBodyLog(async (req) => {
  const json = await req.clone().json();

  logger.info("request", { body: json });

  return new Response(JSON.stringify(req.body));
});

import { logger, withAxiom } from "@/lib/axiom/server";

export const POST = withAxiom(async (req) => {
  const json = await req.json();
  logger.info("request", { body: json });

  return new Response(JSON.stringify(req.body));
});

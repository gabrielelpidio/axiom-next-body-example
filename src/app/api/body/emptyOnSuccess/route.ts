import { logger, withAxiomEmptySuccess } from "@/lib/axiom/server";
import { transformRouteHandlerSuccessResult } from "@axiomhq/nextjs";

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const POST = withAxiomEmptySuccess(async (req) => {
  const json = await req.json();
  const start = Date.now();

  sleep(1000);

  const end = Date.now();

  const response = new Response(JSON.stringify(req.body));

  // Possible duplicate logs with both onSuccess and onError if anything below throws
  const [message, report] = transformRouteHandlerSuccessResult({
    req,
    res: response,
    start,
    end,
  });
  report.body = json;
  logger.info(message, report);

  return response;
});

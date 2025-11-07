import axiomClient from "@/lib/axiom/axiom";
import { Logger, ConsoleTransport, AxiomJSTransport } from "@axiomhq/logging";
import {
  createAxiomRouteHandler,
  nextJsFormatters,
  transformRouteHandlerSuccessResult,
} from "@axiomhq/nextjs";

export const logger = new Logger({
  transports: [
    new AxiomJSTransport({
      axiom: axiomClient,
      dataset: process.env.NEXT_PUBLIC_AXIOM_DATASET!,
    }),
    new ConsoleTransport({ prettyPrint: true }),
  ],
  formatters: nextJsFormatters,
});

export const withAxiom = createAxiomRouteHandler(logger);

export const withAxiomEmptySuccess = createAxiomRouteHandler(logger, {
  onSuccess: () => {},
});

export const withAxiomBodyLog = createAxiomRouteHandler(logger, {
  onSuccess: async (data) => {
    const json = await data.req.json();
    const [message, report] = transformRouteHandlerSuccessResult(data);

    report.body = json;

    logger.info(message, report);
  },
});

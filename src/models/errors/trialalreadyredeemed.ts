import * as z from "zod/v4-mini";
import { RubaError } from "./rubaerror.js";

export type TrialAlreadyRedeemedData = {
  error: "TrialAlreadyRedeemed";
  detail: string;
};

export class TrialAlreadyRedeemed extends RubaError {
  error: "TrialAlreadyRedeemed";
  detail: string;

  /** The original data that was passed to this error instance. */
  data$: TrialAlreadyRedeemedData;

  constructor(
    err: TrialAlreadyRedeemedData,
    httpMeta: { response: Response; request: Request; body: string },
  ) {
    const message = "message" in err && typeof err.message === "string"
      ? err.message
      : `API error occurred: ${JSON.stringify(err)}`;
    super(message, httpMeta);
    this.data$ = err;
    this.error = err.error;
    this.detail = err.detail;

    this.name = "TrialAlreadyRedeemed";
  }
}

/** @internal */
export const TrialAlreadyRedeemed$inboundSchema: z.ZodMiniType<
  TrialAlreadyRedeemed,
  unknown
> = z.pipe(
  z.object({
    error: z.literal("TrialAlreadyRedeemed"),
    detail: z.string(),
    request$: z.custom<Request>(x => x instanceof Request),
    response$: z.custom<Response>(x => x instanceof Response),
    body$: z.string(),
  }),
  z.transform((v) => {
    return new TrialAlreadyRedeemed(v, {
      request: v.request$,
      response: v.response$,
      body: v.body$,
    });
  }),
);

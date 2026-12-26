import { LlmError } from "./errors.js";
import type { IStep, LlmClient, LlmRequest, LlmResponse } from "./types.js";

export class FakeLlmClient implements LlmClient {
  readonly calls: LlmRequest[] = [];
  private counter = 0;

  constructor(private readonly script: IStep[]) {}

  async complete(
    req: LlmRequest,
    opts: { signal: AbortSignal },
  ): Promise<LlmResponse> {
    // Record first, so failed attempts are counted too.
    this.calls.push(req);

    // "abort" fires only once, so a listener added later would never run.
    if (opts.signal.aborted) {
      throw new LlmError("aborted", "Request aborted");
    }

    const step = this.script[this.counter];
    this.counter++;
    if (step === undefined) {
      throw new Error("FakeLlmClient: script exhausted");
    }

    switch (step.type) {
      case "ok":
        return {
          text: step.text,
          stopReason: step.stopReason ?? "end",
          model: "fake-model",
          usage: { inputTokens: 0, outputTokens: 0 },
        };
      case "error":
        throw new LlmError(step.kind, `Fake error: ${step.kind}`);
      case "hang":
        // Never resolves; only an abort ends it.
        return new Promise((_, reject) => {
          opts.signal.addEventListener(
            "abort",
            () => reject(new LlmError("aborted", "Request aborted")),
            { once: true },
          );
        });
    }
  }
}

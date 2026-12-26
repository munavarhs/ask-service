import { IKind } from "./types.js";

export class LlmError extends Error {
  readonly kind: IKind;
  constructor(kind: IKind, message: string) {
    super(message);
    this.name = "LlmError";
    this.kind = kind;
  }
  get retryable(): boolean {
    switch (this.kind) {
      case "rate_limited":
      case "server":
      case "timeout":
      case "network":
        return true;
      default:
        return false;
    }
  }
}

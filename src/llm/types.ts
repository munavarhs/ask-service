export type StopReason = "end" | "max_tokens" | "refusal" | "other";
export type IKind =
  | "rate_limited"
  | "server"
  | "bad_request"
  | "auth"
  | "timeout"
  | "network"
  | "aborted";
export type IStep =
  | { type: "ok"; text: string; stopReason?: StopReason }
  | { type: "error"; kind: IKind }
  | { type: "hang" };

export interface LlmRequest {
  system: string;
  user: string;
  maxTokens: number;
  json?: { name: string; schema: Record<string, unknown> }; // ask for structured output
}

export interface LlmResponse {
  text: string; // always a string, even for structured output
  stopReason: StopReason;
  model: string;
  usage: { inputTokens: number; outputTokens: number };
}

export interface LlmClient {
  complete(
    req: LlmRequest,
    opts: { signal: AbortSignal },
  ): Promise<LlmResponse>;
}

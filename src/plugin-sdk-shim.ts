// Shim for stringEnum removed from openclaw/plugin-sdk in 2026.3.22+
import { Type, type TSchema } from "@sinclair/typebox";

export function stringEnum<T extends string[]>(values: T) {
  return Type.Union(values.map(v => Type.Literal(v)) as any);
}

// Re-export everything from the real plugin-sdk
export * from "openclaw/plugin-sdk";

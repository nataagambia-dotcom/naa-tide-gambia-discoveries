export function keyFor(provider: string): string;
export function complete(options: { provider: string; model: string; system: string; history: { role: 'user' | 'assistant'; text: string }[]; maxTokens?: number }): Promise<{ text: string; usage: { input: number; output: number } }>;

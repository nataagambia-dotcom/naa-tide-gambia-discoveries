export function storageMode(): 'file' | 'object';
export function getBlob(key: string, mode?: 'file' | 'object', options?: { timeoutMs?: number; fresh?: boolean }): Promise<Buffer>;

export function areAllNumbers(obj: Record<string, unknown>): obj is Record<string, number> {
    return Object.values(obj).every((v) => typeof v === 'number' && Number.isFinite(v))
    }
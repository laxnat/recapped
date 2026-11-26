/**
 * Formats a UTC timestamp string from Supabase for local display
 * Does not mutate -- takes a string, returns a string
 */
export function formatLocalDate(utcTimestamp: string) : string {
    return new Date(utcTimestamp).toLocaleDateString();
}

/**
 * Formats a UTC timestamp string with time included
 */
export function formatLocalDateTime(utcTimestamp: string) : string {
    return new Date(utcTimestamp).toLocaleString();
}
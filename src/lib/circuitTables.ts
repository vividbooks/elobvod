/** Oddělené od případné LMS tabulky `assignments` (class_id, title, …). Viz supabase/schema.sql. */
export const CIRCUIT_ASSIGNMENTS_TABLE = 'circuit_assignments' as const;
export const CIRCUIT_SUBMISSIONS_TABLE = 'circuit_submissions' as const;

/** T-427: odevzdání se zapisují a čtou jen přes RPC (anonymní výpis tabulky je zavřený). */
export const CIRCUIT_SUBMIT_RPC = 'circuit_submit' as const;
export const CIRCUIT_SUBMISSION_GET_RPC = 'circuit_submission_get' as const;

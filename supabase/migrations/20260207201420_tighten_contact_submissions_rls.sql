/*
  # Tighten contact_submissions RLS policy

  1. Changes
    - Drop existing INSERT policy and replace with stricter version
    - Require at least one contact method (email or phone)
    - Require full_name to be non-empty
    - Enforce field length limits
    - Restrict insertable columns by defaulting created_at to now()

  2. Security
    - Anon can only INSERT (no SELECT, UPDATE, DELETE)
    - Must provide valid full_name
    - Must provide at least email or phone
    - All fields length-limited to prevent abuse
*/

DROP POLICY IF EXISTS "Allow anonymous contact form submissions" ON public.contact_submissions;
DROP POLICY IF EXISTS "Anon can insert valid contact submissions" ON public.contact_submissions;

CREATE POLICY "Anon can insert validated contact submissions"
  ON public.contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (
    full_name IS NOT NULL
    AND length(TRIM(BOTH FROM full_name)) >= 2
    AND length(full_name) <= 200
    AND (
      (email IS NOT NULL AND length(TRIM(BOTH FROM email)) >= 5 AND email ~ '^[^@\s]+@[^@\s]+\.[^@\s]+$')
      OR
      (phone IS NOT NULL AND length(TRIM(BOTH FROM phone)) >= 7)
    )
    AND (email IS NULL OR length(email) <= 320)
    AND (phone IS NULL OR length(phone) <= 30)
    AND (message IS NULL OR length(message) <= 3000)
    AND (help_type IS NULL OR length(help_type) <= 100)
    AND (preferred_language IS NULL OR length(preferred_language) <= 50)
  );
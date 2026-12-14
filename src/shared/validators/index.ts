/**
 * @file index.ts
 * @description Enterprise validation helpers and input sanitizers.
 * @module shared/validators
 */

/** Validates email address format */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email.trim());
}

/** Validates 10-digit Indian phone number format */
export function isValidIndianPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, '');
  return digits.length === 10 && /^[6-9]\d{9}$/.test(digits);
}

/** Validates standard HTTP/HTTPS URL format */
export function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/** Validates UUID v4 format string */
export function isValidUUID(uuid: string): boolean {
  const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
  return uuidRegex.test(uuid);
}

/** Validates URL slug format */
export function isValidSlug(slug: string): boolean {
  const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
  return slugRegex.test(slug);
}

/** Evaluates password strength score (0 to 4) */
export function evaluatePasswordStrength(password: string): { score: number; feedback: string } {
  let score = 0;
  if (!password) return { score: 0, feedback: 'Password is required' };
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  const feedbackMap: Record<number, string> = {
    0: 'Very Weak',
    1: 'Weak',
    2: 'Fair',
    3: 'Good',
    4: 'Strong'
  };

  return { score, feedback: feedbackMap[score] || 'Weak' };
}

/** Checks if a file extension is included in allowed extensions list */
export function isValidFileExtension(fileName: string, allowedExtensions: string[]): boolean {
  const ext = fileName.split('.').pop()?.toLowerCase();
  if (!ext) return false;
  return allowedExtensions.map((e) => e.toLowerCase().replace('.', '')).includes(ext);
}

/** Validates file size against maximum bytes limit */
export function isValidFileSize(fileSizeBytes: number, maxBytes: number): boolean {
  return fileSizeBytes > 0 && fileSizeBytes <= maxBytes;
}

/** Generic input sanitizer removing script tags and HTML markup */
export function sanitizeInput(input: string): string {
  return input
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/[<>]/g, '')
    .trim();
}

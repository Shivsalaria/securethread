/**
 * Extracts the title from a path string.
 * Takes the last segment and converts it from kebab-case or snake_case to Title Case.
 * 
 * Example: 
 * Input: "mitreAttack/reconnaissance/active-scanning/vulnerability-scanning"
 * Output: "Vulnerability Scanning"
 * 
 * Input: "reconnaissance/active_scanning/scanning_ip_blocks"
 * Output: "Scanning Ip Blocks"
 * 
 * @param path - The path string (e.g., "mitreAttack/reconnaissance/active-scanning/vulnerability-scanning" or "/mitreAttack/...")
 * @returns The extracted title in Title Case format
 */
export const extractTitleFromPath = (path: string): string => {
  if (!path || typeof path !== 'string') {
    return '';
  }

  // Remove leading and trailing slashes, then split the path by '/' and filter out empty segments
  const segments = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  
  if (segments.length === 0) {
    return '';
  }

  // Get the last segment (the technique/activity name)
  const lastSegment = segments[segments.length - 1];

  // Convert kebab-case or snake_case to Title Case
  // First handle hyphens, then handle underscores
  return lastSegment
    .split(/[-_]/) // Split by hyphens or underscores
    .map(word => {
      if (word.length === 0) return word;
      return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    })
    .join(' ');
};

/**
 * Extracts the attack profile from a path string.
 * Takes the first segment and converts it from camelCase to kebab-case.
 * 
 * Example:
 * Input: "mitreAttack/reconnaissance/active-scanning/vulnerability-scanning"
 * Output: "mitre-attack"
 * 
 * Input: "/mitreAttack/reconnaissance/..."
 * Output: "mitre-attack"
 * 
 * @param path - The path string (e.g., "mitreAttack/reconnaissance/active-scanning/vulnerability-scanning" or "/mitreAttack/...")
 * @returns The extracted attack profile in kebab-case format
 */
export const extractAttackProfileFromPath = (path: string): string => {
  if (!path || typeof path !== 'string') {
    return '';
  }

  // Remove leading and trailing slashes, then split the path by '/' and filter out empty segments
  const segments = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  
  if (segments.length === 0) {
    return '';
  }

  // Get the first segment (the attack profile name)
  const firstSegment = segments[0];

  // Convert camelCase to kebab-case
  // Insert hyphens before uppercase letters and convert to lowercase
  return firstSegment
    .replace(/([a-z])([A-Z])/g, '$1-$2') // Insert hyphen before uppercase letters
    .toLowerCase();
};

/**
 * Removes the first segment from a path string and converts it to snake_case format for API.
 * Converts kebab-case segments to snake_case (hyphens to underscores).
 * 
 * Example:
 * Input: "/mitreAttack/reconnaissance/active-scanning/vulnerability-scanning"
 * Output: "reconnaissance/active_scanning/vulnerability_scanning"
 * 
 * @param path - The path string (e.g., "/mitreAttack/reconnaissance/active-scanning/vulnerability-scanning")
 * @returns The path with the first segment removed and converted to snake_case format
 */
export const removeFirstSegmentFromPath = (path: string): string => {
  if (!path || typeof path !== 'string') {
    return '';
  }

  // Remove leading and trailing slashes, then split the path by '/' and filter out empty segments
  const segments = path.replace(/^\/+|\/+$/g, '').split('/').filter(Boolean);
  
  if (segments.length <= 1) {
    return '';
  }

  // Remove the first segment and convert remaining segments from kebab-case to snake_case
  return segments
    .slice(1)
    .map(segment => segment.replace(/-/g, '_')) // Convert hyphens to underscores
    .join('/');
};

/**
 * Converts a Title Case string to snake_case for API path usage.
 * Handles multi-word strings with spaces, hyphens, and underscores.
 * 
 * Example:
 * Input: "Active Scanning"
 * Output: "active_scanning"
 * 
 * Input: "Scanning IP Blocks"
 * Output: "scanning_ip_blocks"
 * 
 * @param name - The Title Case string (e.g., "Active Scanning", "Scanning IP Blocks")
 * @returns The snake_case version of the string
 */
export const titleCaseToSnakeCase = (name: string): string => {
  if (!name || typeof name !== 'string') {
    return '';
  }

  return name
    .trim()
    // Replace spaces, hyphens, and underscores with a temporary delimiter
    .replace(/[\s\-_]+/g, ' ')
    // Split by spaces
    .split(' ')
    // Filter out empty strings
    .filter(Boolean)
    // Convert each word to lowercase
    .map(word => word.toLowerCase())
    // Join with underscores
    .join('_');
};






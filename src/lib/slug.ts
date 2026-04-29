export function getHabitSlug(name: string): string {
	return name
	  .toLowerCase()
	  .trim()
	  .replace(/\s+/g, "-")           // spaces → hyphens
	  .replace(/[^a-z0-9-]/g, "")    // remove special chars (& ! @ etc)
	  .replace(/-{2,}/g, "-")        // collapse double hyphens → single
	  .replace(/^-+|-+$/g, "");      // strip leading/trailing hyphens
  }
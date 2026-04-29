export function getTodayString(): string {
	return new Date().toISOString().slice(0, 10);
  }
  
  export function getDateInLongFormat(dateStr: string): string {
	const [year, month, day] = dateStr.split("-").map(Number);
	const date = new Date(Date.UTC(year, month - 1, day));
	return date.toLocaleDateString("en-US", {
	  weekday: "long",
	  year: "numeric",
	  month: "long",
	  day: "numeric",
	  timeZone: "UTC",
	});
  }
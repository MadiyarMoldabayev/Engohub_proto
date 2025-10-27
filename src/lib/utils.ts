export function formatFileSize(bytes: number, decimals: number = 2): string {
  if (bytes === 0) return "0 Б";

  const k = 1024;
  const sizes = ["Б", "КБ", "МБ", "ГБ", "ТБ", "ПБ"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));

  const size = parseFloat((bytes / Math.pow(k, i)).toFixed(decimals));
  return `${size} ${sizes[i]}`;
}

export function formatDate(dateInput: string | Date, type: "full" | "month" = "full"): string {
  const date = new Date(dateInput);

  const options: Intl.DateTimeFormatOptions =
    type === "month"
      ? { month: "long", year: "numeric" }
      : { day: "numeric", month: "long", year: "numeric" };

  let formatted = new Intl.DateTimeFormat("ru-RU", options).format(date);

  formatted = formatted.replace(/\s?г\.?$/, "").trim();

  if (type === "month") {
    formatted = formatted.charAt(0).toUpperCase() + formatted.slice(1);
  }

  return formatted;
}

export function stripHTML(html: string): string {
  if (!html) {
    return "";
  }

  return html.replace(/<[^>]+>/g, "").trim();
}

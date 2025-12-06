export function maskString(str) {
  if (!str) return "";

  const visiblePart = str.slice(-4); // last 4 chars
  const maskedPart = str.slice(0, -4).replace(/./g, "*"); // mask rest

  // insert space every 4 chars in the masked section
  const formattedMasked = maskedPart.replace(/(.{4})/g, "$1 ");

  return (formattedMasked + visiblePart).trim();
}

export function maskLastFour(str) {
  if (!str) return "";

  const visiblePart = str.slice(-4); // last 4 characters
  return `**** ${visiblePart}`;
}

export const formatDate = (dateInput: string | Date): string => {
  const date = typeof dateInput === "string" ? new Date(dateInput) : dateInput;

  const options: Intl.DateTimeFormatOptions = {
    day: "2-digit",
    month: "short", // Dec, Jan, Feb...
    hour: "numeric",
    minute: "2-digit",
    hour12: true, // ensures AM/PM format
  };

  return new Intl.DateTimeFormat("en-US", options).format(date);
};

export function extractTime(dateStr) {
  // Try to parse the date string into a Date object
  const date = new Date(dateStr);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  // Extract hours and minutes
  let hours = date.getHours();
  const minutes = date.getMinutes();

  // Determine AM/PM
  const ampm = hours >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 should be 12

  // Pad minutes with leading zero if needed
  const minutesStr = minutes < 10 ? "0" + minutes : minutes;

  return `${hours}:${minutesStr} ${ampm}`;
}

export function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1);
}

export const getInitials = (name) => {
  if (!name) return "";

  const parts = name.trim().split(/\s+/);

  if (parts.length === 1) {
    return parts[0][0].toUpperCase();
  }

  return (parts[0][0] + parts[1][0]).toUpperCase();
};

export function getCalendarGrid(year, month) {
  // month: 0-indexed (0 = January, 10 = November)
  const dates = [];

  // 1. Get number of days in the month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // 2. Create date objects for each day
  for (let day = 1; day <= daysInMonth; day++) {
    dates.push(new Date(year, month, day));
  }

  // 3. Convert to Monday-based grid
  const weeks = [];
  let currentWeek = [];

  // Helper: Convert JS day index (Sun=0...Sat=6) to Monday=0...Sunday=6
  const toMondayFirst = (jsDay) => (jsDay === 0 ? 6 : jsDay - 1);

  // 4. Fill leading nulls for first week
  const firstDay = toMondayFirst(dates[0].getDay());
  for (let i = 0; i < firstDay; i++) {
    currentWeek.push(null);
  }

  // 5. Fill actual days
  dates.forEach((date) => {
    currentWeek.push(new Date(date)); // push day number only (or push the entire date object)

    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  });

  // 6. Fill trailing nulls
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  return weeks;
}

export function extractHour(dateStr) {
  // Try to parse the date string into a Date object
  const date = new Date(dateStr);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  // Extract hours and minutes
  let hours = date.getHours();

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 should be 12

  return `${hours}:00`;
}

export function extractAmPm(dateStr) {
  const date = new Date(dateStr);
  // Check if the date is valid
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  // Extract hours and minutes
  let hours = date.getHours();

  // Determine AM/PM
  const ampm = hours >= 12 ? "PM" : "AM";

  return ampm;
}

export function extractHourMinutes(dateStr) {
  // Try to parse the date string into a Date object
  const date = new Date(dateStr);

  // Check if the date is valid
  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  // Extract hours and minutes
  let hours = date.getHours();
  const minutes = date.getMinutes();

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // 0 should be 12

  // Pad minutes with leading zero if needed
  const minutesStr = minutes < 10 ? "0" + minutes : minutes;

  return `${hours}:${minutesStr}`;
}

export const getCurrentHour = (dateStr) => {
  const current = new Date();
  const currentHour = new Date(
    current.getFullYear(),
    current.getMonth(),
    current.getDate(),
    current.getHours(),
    0,
    0
  ).toISOString();

  // return sections.find((section) => section.hour === currentHour);
  return new Date(dateStr).getHours() === current.getHours();
};

export function formatCardNumber(value: string | number): string {
  // Convert to string in case a number is passed
  const strValue = String(value).replace(/\D/g, ""); // Remove non-digit characters

  // Insert a space every 4 digits
  return strValue.replace(/(.{4})/g, "$1 ").trim();
}

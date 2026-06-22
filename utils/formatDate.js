function formatDate(inputDate) {
  let date;

  // DD.MM.YYYY
  if (inputDate.includes(".")) {
    const [day, month, year] = inputDate.split(".");
    date = new Date(`${year}-${month}-${day}`);
  }

  // DD/MM/YYYY
  else if (inputDate.includes("/")) {
    const [day, month, year] = inputDate.split("/");
    date = new Date(`${year}-${month}-${day}`);
  }

  // DD-MM-YYYY
  else if (/^\d{2}-\d{2}-\d{4}$/.test(inputDate)) {
    const [day, month, year] = inputDate.split("-");
    date = new Date(`${year}-${month}-${day}`);
  }

  // Other formats (March 12, 2026 / 2026-12-03)
  else {
    date = new Date(inputDate);
  }

  if (isNaN(date.getTime())) {
    throw new Error("Invalid date format");
  }

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

module.exports = formatDate;
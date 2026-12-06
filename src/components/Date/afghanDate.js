import React from "react";

const AfghanDate = ({ date, type }) => {
  if (!date) return <span>-</span>;

  const afghanMonths = [
    "حمل",
    "ثور",
    "جوزا",
    "سرطان",
    "اسد",
    "سنبله",
    "میزان",
    "عقرب",
    "قوس",
    "جدی",
    "دلو",
    "حوت",
  ];

  const convertToAfghanDate = (inputDate) => {
    const dateObject = new Date(inputDate);

    if (isNaN(dateObject.getTime())) return "-";

    const parts = new Intl.DateTimeFormat("en-US-u-ca-persian", {
      timeZone: "Asia/Kabul",
      year: "numeric",
      month: "numeric",
      day: "2-digit",
    }).formatToParts(dateObject);

    const year = parts.find((p) => p.type === "year")?.value;
    const month = Number(parts.find((p) => p.type === "month")?.value);
    const day = parts.find((p) => p.type === "day")?.value;

    const monthName = afghanMonths[month - 1];

    if (type === "month") {
      return `${monthName}, ${year}`;
    }

    return `${day}/${Number(month)}/${year}`;
  };

  return <span>{convertToAfghanDate(date)}</span>;
};

export default AfghanDate;
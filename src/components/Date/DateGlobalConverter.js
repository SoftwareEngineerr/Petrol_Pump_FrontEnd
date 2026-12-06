import { useMemo } from "react";

export const DateGlobalConvertor = (date) => {
  return useMemo(() => {
    if (!date) {
      return {
        formatNormalDate: "",
        gregorianDate: "",
        arabicDate: "",
      };
    }

    // Create event date from dayjs
    const event = new Date(date.format("D MMMM YYYY"));

    // Normal (English) date formatter
    const formatDate = (dateString) => {
      const months = [
        "January","February","March","April","May","June",
        "July","August","September","October","November","December"
      ];

      const dt = new Date(dateString);
      const d = dt.getDate();
      const m = dt.getMonth();
      const y = dt.getFullYear();

      return `${d} ${months[m]} ${y}`;
    };

    // Convert based on locale
    const getDt = (locale) => {
      if (locale === "fa-IR") {
        const arr = [
          "دی","بهمن","اسفند","فروردین","اردیبهشت","خرداد",
          "تیر","مرداد","شهریور","مهر","آبان","آذر"
        ];

        const convertmonths = [
          "جدی","دلو","حوت","حمل","ثور","جوزا",
          "سرطان","اسد","سنبله","میزان","عقرب","قوس"
        ];

        const getMonth = event.toLocaleDateString(locale, { month: "long" });
        const currentDate = event.toLocaleDateString(locale, {
          weekday: "long",
          year: "numeric",
          month: "short",
          day: "numeric",
        });

        const monthIndex = arr.indexOf(getMonth);
        return currentDate.replace(getMonth, convertmonths[monthIndex]);
      }

      return event.toLocaleDateString(locale, {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    };

    const normalDate = new Date().toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    return {
      formatNormalDate: formatDate(normalDate),
      gregorianDate: getDt("fa-IR"),
      arabicDate: getDt("ar-TN-u-ca-islamic"),
    };
  }, [date]); // recalculates ONLY when date changes
};

import React, { useState, useEffect } from "react";
import dayjs from "dayjs";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import TextField from "@mui/material/TextField";

// ------------------------------------
// Component
// ------------------------------------
export function Date(props) {
  const [selectedDate, setSelectedDate] = useState(dayjs());

  const myfunc = (date) => {
    if (!date) return;
    console.log("Selected Month:", date.format("MMMM YYYY"));
  };

  useEffect(() => {
    setSelectedDate(dayjs());
  }, []);

  const maxSelectableDate = dayjs().endOf("month");

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        views={["month"]}
        value={selectedDate}
        maxDate={maxSelectableDate}
        onChange={(date) => {
          setSelectedDate(date);
          myfunc(date);
          if (props.onChange) props.onChange(date || null);
        }}
        slotProps={{
          textField: {
            ...props,
            label: "Select Month",
            value: selectedDate ? selectedDate.format("MMMM YYYY") : "",
          },
        }}
      />
    </LocalizationProvider>
  );
}

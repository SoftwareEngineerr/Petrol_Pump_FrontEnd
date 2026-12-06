import React, { useState, useEffect } from "react";
import { Grid } from "@mui/material";
import CustomForm from "../../../components/form/form";
import { useDispatch } from "react-redux";
import { PostRequest } from "../../../redux/actions/PostRequest";

const PropertyForm = ({ formData, userToken, url, onSuccess , Clear ,Clear2 , MoreData }) => {
  const dispatch = useDispatch();

  // inputValues is always an object mapping field names to values
  const [inputValues, setInputValues] = useState();
useEffect(() => {
  if (formData && formData.length > 0) {
    const today = new Date();
    const todayStr = `${today.getFullYear()}-${String(
      today.getMonth() + 1
    ).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    const initialValues = Object.fromEntries(
      formData.map((item) => 
      [
        item.name,
        item.feildtype == "date" ? todayStr : "",
      ])
    );

    setInputValues({
      ...initialValues,
      category: true,
      ...MoreData,
    });
  }
}, [formData, MoreData]);


  const handleInputChange = (e) => {
    setInputValues((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };


const ChangeOnSelect = (getparam) => {
  setInputValues((prev) => ({
    ...prev,
    [getparam[1]]: getparam[0], // dynamic key assignment
  }));
};


   const CashOrLoan = (e, name) => {
        setInputValues((prev) => {
            const updated = {
                ...prev,
                category: !prev.category, // use prev instead of inputValues
            };
            console.log(updated); // logs the new, updated value
            return updated;
        });
    };
const ChangeDate = (e, name) => {
  const d = new Date(e);

  setInputValues((prev) => {
    const updated = {
      ...prev,
      [name]: `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`,
    };

    const { PaymentStartDate, PaymentEndDate, rent } = updated;

    if (!PaymentStartDate || !PaymentEndDate || !rent) {
      return updated;
    }

    const parseDate = (dateStr) => {
      const [y, m, d] = dateStr.split("-").map(Number);
      return new Date(y, m - 1, d);
    };

    const daysInMonth = (y, m) =>
      new Date(y, m + 1, 0).getDate();

    const start = parseDate(PaymentStartDate);
    const end = parseDate(PaymentEndDate);

    let totalRent = 0;
    let extraDaysPayment = 0;
    let fullMonths = 0;

    /* =====================================
       CASE 1️⃣ SAME MONTH (CRITICAL FIX)
    ===================================== */
    if (
      start.getFullYear() === end.getFullYear() &&
      start.getMonth() === end.getMonth()
    ) {
      const dim = daysInMonth(
        start.getFullYear(),
        start.getMonth()
      );

      const days =
        end.getDate() - start.getDate() + 1;

      totalRent = (rent / dim) * days;

      updated.extraDaysPayment = totalRent.toFixed(2);
      updated.advance = totalRent.toFixed(2);
      updated.remainDaysAmount = "0.00";
      updated.remainingMonths = 0;

      return updated;
    }

    /* =====================================
       CASE 2️⃣ FIRST MONTH (PRORATED)
    ===================================== */
    const startMonthDays = daysInMonth(
      start.getFullYear(),
      start.getMonth()
    );

    const firstMonthDays =
      startMonthDays - start.getDate() + 1;

    extraDaysPayment =
      (rent / startMonthDays) * firstMonthDays;

    totalRent += extraDaysPayment;

    /* =====================================
       FULL MIDDLE MONTHS
    ===================================== */
    let current = new Date(
      start.getFullYear(),
      start.getMonth() + 1,
      1
    );

    while (
      current.getFullYear() < end.getFullYear() ||
      (current.getFullYear() === end.getFullYear() &&
        current.getMonth() < end.getMonth())
    ) {
      totalRent += Number(rent);
      fullMonths++;
      current.setMonth(current.getMonth() + 1);
    }

    /* =====================================
       LAST MONTH (PRORATED)
    ===================================== */
    const endMonthDays = daysInMonth(
      end.getFullYear(),
      end.getMonth()
    );

    totalRent +=
      (rent / endMonthDays) * end.getDate();

    /* =====================================
       SAVE RESULTS
    ===================================== */
    updated.extraDaysPayment = extraDaysPayment.toFixed(2);
    updated.advance = totalRent.toFixed(2);
    updated.remainDaysAmount = (
      totalRent - extraDaysPayment
    ).toFixed(2);
    updated.remainingMonths = fullMonths;

    return updated;
  });
};




  const handleSubmit = async (e) => {
    e.preventDefault();
    // return false
    // POST request
    const postResponse = await dispatch(PostRequest(url, userToken, inputValues));

    console.log("Form submission response:", postResponse)
    // if()
    if(postResponse != "Error"){
        if(Clear){
          sessionStorage.removeItem(Clear);
        }
        if(Clear2){
          sessionStorage.removeItem(Clear2);
        }
        
    
        // Reset inputValues to empty strings (do NOT touch formData)
        if (formData && formData.length > 0) {
         const resetValues = formData.reduce((acc, item) => {
          if (item.feildtype === "input") {
            acc[item.name] = "";
          }
          return acc;
        }, {});

       setInputValues((oldvalue) => ({
        ...oldvalue,
        ...resetValues,
      }));


          // cosnole.log(resetValues)
    
        }
    }

    // Call parent callback to reload table
    if (onSuccess) onSuccess();
  };

  return (
    <form onSubmit={handleSubmit}>
      <Grid container spacing={2}>
        <CustomForm
          data={formData}           // keep the array of field definitions
          handleInputChange={handleInputChange}
          ChangeOnSelect={ChangeOnSelect}
          ChangeDate={ChangeDate}
          sliderChange={CashOrLoan}
          inputValues={inputValues} // controlled values
        />
      </Grid>
    </form>
  );
};

export default PropertyForm;

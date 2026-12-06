import React, { useEffect, useState } from "react";
import {
  Box,
  Paper,
  Tabs,
  Tab,
  Divider,
  Typography,
} from "@mui/material";

import { motion, AnimatePresence } from "framer-motion";

import { CustomSelect } from "../../../components/select/select";
import AnnouncementTable from "./components/AnnouncementTable";
import { useDispatch, useSelector } from "react-redux";
import { GetRequest } from "../../../redux/actions/GetRequest";
import { PostRequest } from "../../../redux/actions/PostRequest";

const fields = {
  maintenance: {
    label: "Maintenance",
    oldDues: "oldMaintenanceDues",
    inputs: [
      {
        key: "monthlyMaintenance",
        label: "Monthly Maintenance",
      },
    ],
  },

  bill: {
    label: "Bill",
    oldDues: "oldBillDues",
    inputs: [
      {
        key: "currentUnits",
        label: "Current Units",
      },
      {
        key: "amount",
        label: "Amount",
      },
    ],
  },
};

const initialProperties = [
  {
    id: 1,
    propertyName: "House A",
    tenantName: "Ahmad Khan",
    oldMaintenanceDues: 500,
    oldBillDues: 300,
    oldUnits: 120,
    oldAmount: 1500,
    lastAnnouncement: {},
  },
  {
    id: 2,
    propertyName: "House B",
    tenantName: "Samiullah",
    oldMaintenanceDues: 200,
    oldBillDues: 0,
    oldUnits: 90,
    oldAmount: 1000,
    lastAnnouncement: {},
  },
  {
    id: 3,
    propertyName: "Apartment 101",
    tenantName: "Mohammad Ali",
    oldMaintenanceDues: 300,
    oldBillDues: 450,
    oldUnits: 150,
    oldAmount: 2000,
    lastAnnouncement: {},
  },
  {
    id: 4,
    propertyName: "Apartment 102",
    tenantName: "Abdul Rahman",
    oldMaintenanceDues: 600,
    oldBillDues: 200,
    oldUnits: 80,
    oldAmount: 1200,
    lastAnnouncement: {},
  },
  {
    id: 5,
    propertyName: "House C",
    tenantName: "Farid Ahmad",
    oldMaintenanceDues: 0,
    oldBillDues: 150,
    oldUnits: 60,
    oldAmount: 800,
    lastAnnouncement: {},
  },
  {
    id: 6,
    propertyName: "Shop 01",
    tenantName: "Bilal Khan",
    oldMaintenanceDues: 800,
    oldBillDues: 700,
    oldUnits: 200,
    oldAmount: 3000,
    lastAnnouncement: {},
  },
  {
    id: 7,
    propertyName: "Shop 02",
    tenantName: "Hamidullah",
    oldMaintenanceDues: 400,
    oldBillDues: 250,
    oldUnits: 100,
    oldAmount: 1500,
    lastAnnouncement: {},
  },
  {
    id: 8,
    propertyName: "Apartment 201",
    tenantName: "Nasir Ahmad",
    oldMaintenanceDues: 500,
    oldBillDues: 350,
    oldUnits: 130,
    oldAmount: 1800,
    lastAnnouncement: {},
  },
  {
    id: 9,
    propertyName: "Apartment 202",
    tenantName: "Omar Farooq",
    oldMaintenanceDues: 250,
    oldBillDues: 100,
    oldUnits: 70,
    oldAmount: 900,
    lastAnnouncement: {},
  },
  {
    id: 10,
    propertyName: "House D",
    tenantName: "Zahid Khan",
    oldMaintenanceDues: 700,
    oldBillDues: 600,
    oldUnits: 180,
    oldAmount: 2500,
    lastAnnouncement: {},
  },
];

const Announcement = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [paymentType, setPaymentType] = useState("bill");
  const [formData, setFormData] = useState({});
  const [properties, setProperties] = useState();
  const dispatch = useDispatch();
  const api = useSelector((state) => state.Api);
  const token = JSON.parse(sessionStorage.getItem("User_Data"))?.token || undefined;

  const current = fields[paymentType];

  // Handle input changes
  const handleChange = (propertyId, field, value) => {
    setFormData((prev) => ({
      ...prev,
      [paymentType]: {
        ...prev[paymentType],
        [propertyId]: {
          ...prev[paymentType]?.[propertyId],
          [field]: value,
        },
      },
    }));
  };

  const loadproperties = async()=>{
    const res = await dispatch(GetRequest(api.ShowElectricitybill , token, "show"))
    setProperties(res?.data)
    console.log(res.data)
  }

  useEffect(() => {
    loadproperties()
  },[])

  // Submit announcement
  const handleSubmit = async(property) => {
    // const currentDate = new Date().toISOString().split("T")[0];
    const currentDate = new Date().toLocaleDateString("fa-IR", {
      timeZone: "Asia/Kabul",
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

    console.log(property)

    const enteredData =
      formData[paymentType]?.[property.id] || {};

    const data = {
      paymentType,
      propertyId: property.id,
      propertyName: property.propertyName,
      tenantName: property.tenantName,
      oldDues: property[current.oldDues],

      oldUnits:
        paymentType === "bill" ? property.oldUnits : undefined,

      oldAmount:
        paymentType === "bill" ? property.oldAmount : undefined,

      ...enteredData,
      announcementDate: currentDate,
    };

const convertmonths = [
  "جدی", "دلو", "حوت", "حمل", "ثور", "جوزا",
  "سرطان", "اسد", "سنبله", "میزان", "عقرب", "قوس"
];

const persianDate = new Date().toLocaleDateString("fa-IR", {
  timeZone: "Asia/Kabul",
  year: "numeric",
  month: "long",
  day: "numeric",
});

const persianMonth = new Date().toLocaleDateString("fa-IR", {
  timeZone: "Asia/Kabul",
  month: "long",
});

const monthIndex = [
  "دی", "بهمن", "اسفند", "فروردین", "اردیبهشت", "خرداد",
  "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر"
].indexOf(persianMonth);

const afghanDate = persianDate.replace(
  persianMonth,
  convertmonths[monthIndex]
);

console.log(afghanDate);


    console.log("Submitted:", {...property , ...formData , afghanDate: afghanDate});
    const paylaod =  {...property , ...formData?.bill?.[property?.id], afghanDate: afghanDate}
    console.log(paylaod , formData?.bill?.[property?.id])
    await dispatch(PostRequest(api.AddElectricityBill, token ,paylaod))
    await loadproperties()

  console.log(formData)
    setFormData((prev) => ({
      ...prev,
      bill: {
        // ...prev[paymentType],
        [property?.id]: {
            currentUnits: 0,
            amount: 0
        },
      },
    }));
  // };





    // setProperties((prev) =>
    //   prev.map((item) =>
    //     item.id === property.id
    //       ? {
    //           ...item,
    //           lastAnnouncement: {
    //             ...item.lastAnnouncement,
    //             [paymentType]: currentDate,
    //           },
    //         }
    //       : item
    //   )
    // );

    // alert(`${current.label} submitted for ${property.tenantName}`);
  };

  // Format date
  const formatDate = (date) => {
    if (!date) return "Never Announced";

    return new Date(date + "T00:00:00").toLocaleDateString(
      "en-GB",
      {
        day: "2-digit",
        month: "short",
        year: "numeric",
      }
    );
  };

  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="flex-start"
      sx={{ minHeight: "100vh" }}
      p={3}
    >
      <Paper
        elevation={4}
        sx={{
          width: "100%",
          p: 3,
          borderRadius: 2,
        }}
      >
        <Tabs
          value={activeTab}
          onChange={(e, value) => setActiveTab(value)}
          textColor="primary"
          indicatorColor="primary"
          variant="fullWidth"
          sx={{
            mb: 2,
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 600,
              fontSize: 15,
              minHeight: "48px",
            },
          }}
        >
          <Tab label="Announcement" />
        </Tabs>

        <Divider sx={{ mb: 3 }} />

        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <motion.div
              key="announcement"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 25 }}
              transition={{ duration: 0.3 }}
            >
              <CustomSelect
                items={["Bill"]}
                defaultValue="Bill"
                name="Category"
                GetSelectedValue={(value) =>
                  setPaymentType(value.toLowerCase())
                }
              />

              <Typography variant="h6" mb={2}>
                {current.label} Collection
              </Typography>

              <AnnouncementTable
                properties={properties}
                current={current}
                paymentType={paymentType}
                formData={formData}
                onChange={handleChange}
                onSubmit={handleSubmit}
                formatDate={formatDate}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Paper>
    </Box>
  );
};

export default Announcement;  
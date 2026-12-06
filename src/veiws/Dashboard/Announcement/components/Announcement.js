import React, { useState } from "react";
import {
  Box,
  Paper,
  Tabs,
  Tab,
  Divider,
} from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";

import { CustomSelect } from "../../../../components/select/select";
import AnnouncementHeader from "./components/AnnouncementHeader";
import AnnouncementTable from "./components/AnnouncementTable";

import { initialProperties } from "./data/properties";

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

const Announcement = () => {
  const [activeTab, setActiveTab] = useState(0);

  const [paymentType, setPaymentType] = useState("bill");

  const [formData, setFormData] = useState({});

  const [properties, setProperties] = useState(initialProperties);

  const current = fields[paymentType];

  // Update a property input.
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

  // Submit an announcement for a property.
  const handleSubmit = (property) => {
    const currentDate = new Date()
      .toISOString()
      .split("T")[0];

    const enteredData =
      formData[paymentType]?.[property.id] || {};

    const data = {
      paymentType,
      propertyId: property.id,
      propertyName: property.propertyName,
      tenantName: property.tenantName,

      oldDues: property[current.oldDues],

      oldUnits:
        paymentType === "bill"
          ? property.oldUnits
          : undefined,

      oldAmount:
        paymentType === "bill"
          ? property.oldAmount
          : undefined,

      ...enteredData,

      announcementDate: currentDate,
    };

    console.log("Submitted:", data);

    setProperties((prev) =>
      prev.map((item) =>
        item.id === property.id
          ? {
              ...item,

              lastAnnouncement: {
                ...item.lastAnnouncement,
                [paymentType]: currentDate,
              },
            }
          : item
      )
    );

    alert(
      `${current.label} submitted for ${property.tenantName}`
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
        {/* Page navigation */}
        <Tabs
          value={activeTab}
          onChange={(event, value) => setActiveTab(value)}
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

        {/* Announcement content */}
        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <motion.div
              key="announcement"
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 25 }}
              transition={{ duration: 0.3 }}
            >
              <AnnouncementHeader
                paymentType={paymentType}
                current={current}
                onCategoryChange={setPaymentType}
              />

              <AnnouncementTable
                properties={properties}
                current={current}
                paymentType={paymentType}
                formData={formData}
                onChange={handleChange}
                onSubmit={handleSubmit}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </Paper>
    </Box>
  );
};

export default Announcement;    
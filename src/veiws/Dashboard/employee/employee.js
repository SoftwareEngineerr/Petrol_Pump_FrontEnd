import React, { useState } from "react";
import { Box, Paper, Tabs, Tab, Divider } from "@mui/material";
import { motion, AnimatePresence } from "framer-motion";
import { useSelector } from "react-redux";
import { Main } from "../../../constant";
import PropertyForm from "../../../components/viewdata/components/PropertyForm";
import PropertyTable from "../../../components/viewdata/components/PropertyTable";
import FormTable from "./component/table";

const Employee = () => {
  const [data] = useState(Main().Employee);
  const userToken = JSON.parse(sessionStorage.getItem("User_Data"))?.token || undefined;
  const url = useSelector((state) => state.Api);

  const [activeTab, setActiveTab] = useState(0);
  const [reloadTable, setReloadTable] = useState(0);

  // Callback after form submission to reload table
  const handleReloadTable = () => {
    // alert("Property registered successfully")
    setReloadTable((prev) => prev+1);
  };

  return (
    <Box display="flex" justifyContent="center" alignItems="flex-start" sx={{ minHeight: "100vh" }} p={3}>
      <Paper elevation={4} sx={{ width: "100%", p: 3, borderRadius: 2 }}>
        {/* Tabs */}
        <Tabs
          value={activeTab}
          onChange={(e, val) => setActiveTab(val)}
          textColor="primary"
          indicatorColor="primary"
          variant="fullWidth"
          sx={{
            mb: 2,
            "& .MuiTab-root": { textTransform: "none", fontWeight: 600, fontSize: 15, minHeight: "48px" },
          }}
        >
          <Tab label="Register Employee" />
          {/* <Tab label="Owner Information" /> */}
        </Tabs>

        <Divider sx={{ mb: 3 }} />

        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <motion.div key="tab1" initial={{ opacity: 0, x: -25 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 25 }} transition={{ duration: 0.3 }}>
              <PropertyForm Clear="Employee" formData={data.inputs} userToken={userToken} url={url.AddEmployee} onSuccess={handleReloadTable} />
              <Box mt={4}>
                <FormTable url={url.GetEmployees} userToken={userToken} triggerReload={reloadTable} />
              </Box>
            </motion.div>
          )}
        </AnimatePresence>
      </Paper>
    </Box>
  );
};

export default Employee;
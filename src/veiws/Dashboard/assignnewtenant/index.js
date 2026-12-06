
import React, { useEffect, useMemo, useState } from "react";

import {
  Alert,
  Box,
  Button,
  Chip,
  Divider,
  Grid,
  InputAdornment,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableRow,
  TextField,
  Typography,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from "@mui/material";

import {
  HomeWork,
  PersonAdd,
  CleaningServices,
  Lock,
  Person,
  Payments,
} from "@mui/icons-material";

import { motion, AnimatePresence } from "framer-motion";

import {
  RegisterTenant,
  TenantcustomSelect,
} from "../../../components/select/selectOnObject";

import { useDispatch, useSelector } from "react-redux";
import { GetRequest } from "../../../redux/actions/GetRequest";
import { CustomBtn } from "../../../components/button/button";
import Fileimage from "../../../components/image/Fileimage";
import { PostRequest } from "../../../redux/actions/PostRequest";
import { FullDate } from "../../../components/Date/FullDate";

// ==================================================
// AFGHAN HIJRI SHAMSI HELPERS
// ==================================================

const getShamsiDateParts = (date) => {
  const formatter = new Intl.DateTimeFormat(
    "en-US-u-ca-persian-nu-latn",
    {
      timeZone: "Asia/Kabul",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    }
  );

  const parts = formatter.formatToParts(date);

  return {
    year: Number(parts.find((p) => p.type === "year").value),
    month: Number(parts.find((p) => p.type === "month").value),
    day: Number(parts.find((p) => p.type === "day").value),
  };
};

// Find the Gregorian instant corresponding to Shamsi New Year.
// Use UTC noon to avoid timezone boundary problems.
const getShamsiNewYear = (year) => {
  const formatter = new Intl.DateTimeFormat(
    "en-US-u-ca-persian-nu-latn",
    {
      timeZone: "UTC",
      year: "numeric",
      month: "numeric",
      day: "numeric",
    }
  );

  const gregorianYear = year + 621;

  for (let day = 19; day <= 22; day++) {
    const date = new Date(
      Date.UTC(gregorianYear, 2, day, 12)
    );

    const parts = formatter.formatToParts(date);

    const shamsiYear = Number(
      parts.find((p) => p.type === "year").value
    );

    const shamsiMonth = Number(
      parts.find((p) => p.type === "month").value
    );

    const shamsiDay = Number(
      parts.find((p) => p.type === "day").value
    );

    if (
      shamsiYear === year &&
      shamsiMonth === 1 &&
      shamsiDay === 1
    ) {
      return date;
    }
  }

  return null;
};

// Get actual days in the Shamsi year
const getShamsiYearDays = (year) => {
  const currentYear = getShamsiNewYear(year);
  const nextYear = getShamsiNewYear(year + 1);

  if (!currentYear || !nextYear) return 365;

  return Math.round(
    (nextYear.getTime() - currentYear.getTime()) / 86400000
  );
};

// Get days in a Shamsi month
const getShamsiMonthDays = (year, month) => {
  if (month >= 1 && month <= 6) return 31;

  if (month >= 7 && month <= 11) return 30;

  if (month === 12) {
    return getShamsiYearDays(year) === 366 ? 30 : 29;
  }

  return 0;
};

const shamsiMonths = [
  "Hamal",
  "Sawr",
  "Jawza",
  "Saratan",
  "Asad",
  "Sonbola",
  "Mizan",
  "Aqrab",
  "Qaws",
  "Jadi",
  "Dalwa",
  "Hoot",
];

// ==================================================
// MAIN COMPONENT
// ==================================================

const TenantAssignment = () => {
  const dispatch = useDispatch();

  const api = useSelector((state) => state.Api);

  const token =
    JSON.parse(sessionStorage.getItem("User_Data"))?.token ||
    undefined;

  // Properties and tenants
  const [tenants] = useState([]);
  const [properties, setProperties] = useState([]);

  // Form states
  const [selectedProperty, setSelectedProperty] = useState("");
  const [selectedTenant, setSelectedTenant] = useState("");
  const [startDate, setStartDate] = useState("");
  const [monthlyRent, setMonthlyRent] = useState("");
  const [partialRent, setPartialRent] = useState("");
  const [agreementNumber, setAgreementNumber] = useState("");
  const [image, setImage] = useState();

  // Popup and feedback
  const [confirmEmpty, setConfirmEmpty] = useState(false);
  const [message, setMessage] = useState(null);
  const [terminationReason, setTerminationReason] = useState("");

  // ==================================================
  // LOAD PROPERTIES
  // ==================================================

  const loadproperties = async () => {
    const res = await dispatch(
      GetRequest(api.Listproperties, token, "show")
    );

    if (res?.data) {
      setProperties(res.data);
    }
  };

  useEffect(() => {
    loadproperties();
  }, []);

  // ==================================================
  // SELECTED PROPERTY
  // ==================================================

  const currentProperty = useMemo(
    () =>
      properties.find(
        (property) =>
          Number(property.id) === Number(selectedProperty)
      ),
    [properties, selectedProperty]
  );

  const totalDues = currentProperty
    ? Number(currentProperty.rent_balance || 0) +
      Number(currentProperty.bill_balance || 0)
    : 0;

  const duesCleared = totalDues >= 0;

  const isOccupied = currentProperty?.status === "Inactive";

  // ==================================================
  // AVAILABLE TENANTS
  // ==================================================

  const availableTenants = tenants.filter(
    (tenant) =>
      !properties.some(
        (property) =>
          property.isOccupied &&
          property.tenantId === tenant.id
      )
  );

  const selectedTenantData = tenants.find(
    (tenant) => tenant.id === selectedTenant
  );

  // ==================================================
  // SHAMSI PARTIAL RENT CALCULATION
  // ==================================================

  const shamsiDetails = useMemo(() => {
    if (!startDate) return null;

    // startDate is Gregorian YYYY-MM-DD from FullDate
    const date = new Date(`${startDate}T12:00:00+04:30`);

    if (Number.isNaN(date.getTime())) return null;

    const { year, month, day } = getShamsiDateParts(date);

    const daysInMonth = getShamsiMonthDays(year, month);

    if (!daysInMonth) return null;

    return {
      year,
      month,
      monthName: shamsiMonths[month - 1],
      day,
      daysInMonth,
      remainingDays: daysInMonth - day + 1,
    };
  }, [startDate]);

  const calculatedPartialRent = useMemo(() => {
    if (
      !shamsiDetails ||
      !monthlyRent ||
      Number(monthlyRent) <= 0
    ) {
      return 0;
    }

    const {
      daysInMonth,
      remainingDays,
    } = shamsiDetails;

    return Math.round(
      (Number(monthlyRent) / daysInMonth) * remainingDays
    );
  }, [shamsiDetails, monthlyRent]);

  // ==================================================
  // PROPERTY SELECTION
  // ==================================================

  const handlePropertyChange = (event) => {
    const propertyId = Number(event[0]);

    setSelectedProperty(propertyId);
    setSelectedTenant("");
    setStartDate("");
    setPartialRent("");
    setAgreementNumber("0");
    setMessage(null);

    const property = properties.find(
      (item) => Number(item.id) === propertyId
    );

    setMonthlyRent(
      property?.monthlyRent || property?.rent_amount || ""
    );
  };

  // ==================================================
  // EMPTY PROPERTY
  // ==================================================

  const handleEmptyProperty = () => {
    if (!currentProperty) return false;

    if (!isOccupied) {
      setMessage({
        type: "info",
        text: "This property is already empty.",
      });

      return false;
    }

    if (totalDues > 0) {
      setMessage({
        type: "error",
        text: "Please clear all outstanding dues before emptying this property.",
      });

      return false;
    }

    setProperties((previous) =>
      previous.map((property) =>
        property.id === currentProperty.id
          ? {
              ...property,
              tenantId: null,
              tenantName: "",
              isOccupied: false,
            }
          : property
      )
    );

    setSelectedTenant("");
    setStartDate("");
    setPartialRent("");
    setAgreementNumber("0");

    setMessage({
      type: "success",
      text: `${currentProperty.name} has been successfully emptied.`,
    });

    return true;
  };

  // ==================================================
  // ASSIGN TENANT
  // ==================================================

  const handleAssignTenant = async () => {
    if (!currentProperty) {
      setMessage({
        type: "error",
        text: "Please select a property first.",
      });
      return;
    }

    if (isOccupied) {
      setMessage({
        type: "error",
        text: "Please empty the property before assigning a new tenant.",
      });
      return;
    }

    if (!selectedTenant) {
      setMessage({
        type: "error",
        text: "Please select a registered tenant.",
      });
      return;
    }

    if (!startDate) {
      setMessage({
        type: "error",
        text: "Please select the tenant's starting date.",
      });
      return;
    }

    if (!monthlyRent || Number(monthlyRent) <= 0) {
      setMessage({
        type: "error",
        text: "Please enter a valid monthly rent.",
      });
      return;
    }

    const date = new Date(`${startDate}T12:00:00+04:30`);

    if (Number.isNaN(date.getTime())) {
      setMessage({
        type: "error",
        text: "Please enter a valid starting date.",
      });
      return;
    }

    const currentPartialRent =
      partialRent === ""
        ? calculatedPartialRent
        : Number(partialRent);

    const currentAdvance = Number(agreementNumber || 0);

    if (
      !Number.isFinite(currentPartialRent) ||
      currentPartialRent < 0 ||
      !Number.isFinite(currentAdvance) ||
      currentAdvance < 0
    ) {
      setMessage({
        type: "error",
        text: "Partial rent and advance payment cannot be negative or invalid.",
      });
      return;
    }

    const payload = {
      tenant_id: selectedTenant,
      rent_amount: monthlyRent,
      payment_due_day: currentPartialRent,
      agreement_number: currentAdvance,
      start_date: startDate,
      property_id: selectedProperty,
      agreement_document: image,
    };

    const res = await dispatch(
      PostRequest(api.Propertyagreement, token, payload)
    );

    if (res?.success) {
      setMessage({
        type: "success",
        text: `${selectedTenantData?.name || "Tenant"} has been assigned to ${
          currentProperty.name
        }. Initial payment: ${currentPartialRent.toLocaleString()}.`,
      });

      setStartDate("");
      setPartialRent("");
      setAgreementNumber("");
      setMonthlyRent("");
      setImage(undefined);

      loadproperties();
    }
  };

  // ==================================================
  // TERMINATE AGREEMENT
  // ==================================================

  const empty = async (params) => {
    if (!params?.agreement_id) {
      setMessage({
        type: "error",
        text: "Agreement information is missing.",
      });
      return;
    }

    if (!terminationReason.trim()) {
      setMessage({
        type: "error",
        text: "Please provide a termination reason.",
      });
      return;
    }

    const payload = {
      terminationReason,
      agreement_id: params.agreement_id,
    };

    const res = await dispatch(
      PostRequest(api.TerminateProperty, token, payload)
    );

    if (res?.success) {
      setTerminationReason("");
      setConfirmEmpty(false);
      await loadproperties();
    }
  };

  // ==================================================
  // FORMAT AMOUNT
  // ==================================================

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString();

  // ==================================================
  // UI
  // ==================================================

  return (
    <Box sx={{ p: { xs: 1.5, md: 3 } }}>
      <Paper
        elevation={0}
        sx={{
          borderRadius: 3,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
        }}
      >
        {/* HEADER */}

        <Box
          sx={{
            p: 3,
            display: "flex",
            alignItems: "center",
            gap: 2,
            background: (theme) =>
              `linear-gradient(120deg, ${theme.palette.background.paper}, ${theme.palette.action.hover})`,
          }}
        >
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: 2,
              display: "grid",
              placeItems: "center",
              bgcolor: "secondary.main",
              color: "#222",
            }}
          >
            <HomeWork fontSize="large" />
          </Box>

          <Box>
            <Typography variant="h5" fontWeight={800}>
              Tenant Assignment
            </Typography>

            <Typography variant="body2" color="text.secondary">
              Manage property occupancy and assign registered tenants
            </Typography>
          </Box>
        </Box>

        <Divider />

        <Box sx={{ p: { xs: 2, md: 3 } }}>
          {/* PROPERTY SELECTION */}

          <Typography variant="h6" fontWeight={700} mb={2}>
            Select Property
          </Typography>

          <Grid container spacing={2} alignItems="center">
            <Grid item xs={12} md={8}>
              <TenantcustomSelect
                items={properties}
                defaultValue={selectedProperty}
                name="Property"
                label="Select a property"
                GetSelectedValue={handlePropertyChange}
              />
            </Grid>

            <Grid item xs={12} md={4}>
              {currentProperty && (
                <Chip
                  label={
                    isOccupied ? "Occupied Property" : "Empty Property"
                  }
                  color={isOccupied ? "warning" : "success"}
                  variant="outlined"
                  sx={{
                    height: 40,
                    width: "100%",
                    fontWeight: 700,
                    borderRadius: 2,
                  }}
                />
              )}
            </Grid>
          </Grid>

          <AnimatePresence>
            {currentProperty && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 12 }}
              >
                {/* PROPERTY INFORMATION */}

                <Paper
                  variant="outlined"
                  sx={{
                    mt: 3,
                    p: 2.5,
                    borderRadius: 2.5,
                  }}
                >
                  <Typography variant="subtitle1" fontWeight={800} mb={2}>
                    Property Information
                  </Typography>

                  <Table size="small">
                    <TableBody>
                      <TableRow>
                        <TableCell sx={{ color: "text.secondary" }}>
                          Property Name
                        </TableCell>
                        <TableCell align="right">
                          <Typography fontWeight={700}>
                            {currentProperty.name}
                          </Typography>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell sx={{ color: "text.secondary" }}>
                          Current Tenant
                        </TableCell>
                        <TableCell align="right">
                          <Typography fontWeight={700}>
                            {currentProperty.tenant_name || "No tenant"}
                          </Typography>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell sx={{ color: "text.secondary" }}>
                          Monthly Rent
                        </TableCell>
                        <TableCell align="right">
                          <Typography fontWeight={700}>
                            {formatAmount(currentProperty.rent_amount)}
                          </Typography>
                        </TableCell>
                      </TableRow>

                      <TableRow>
                        <TableCell sx={{ color: "text.secondary" }}>
                          Occupancy
                        </TableCell>
                        <TableCell align="right">
                          <Chip
                            size="small"
                            label={isOccupied ? "Occupied" : "Vacant"}
                            color={isOccupied ? "warning" : "success"}
                          />
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </Paper>

                {/* OCCUPIED PROPERTY */}

                {isOccupied && (
                  <Paper
                    variant="outlined"
                    sx={{
                      mt: 3,
                      p: 2.5,
                      borderRadius: 2.5,
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      justifyContent="space-between"
                      mb={2}
                    >
                      <Typography variant="h6" fontWeight={800}>
                        Outstanding Dues
                      </Typography>

                      <Chip
                        label={
                          duesCleared ? "All Cleared" : "Payment Pending"
                        }
                        color={duesCleared ? "success" : "error"}
                      />
                    </Stack>

                    <Table size="small">
                      <TableBody>
                        <TableRow>
                          <TableCell>Outstanding Rent</TableCell>
                          <TableCell align="right">
                            {formatAmount(currentProperty.rent_balance)}
                          </TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell>Bill Dues</TableCell>
                          <TableCell align="right">
                            {formatAmount(currentProperty.bill_balance)}
                          </TableCell>
                        </TableRow>

                        <TableRow>
                          <TableCell>
                            <Typography fontWeight={800}>
                              Total Outstanding
                            </Typography>
                          </TableCell>

                          <TableCell align="right">
                            <Typography
                              fontWeight={800}
                              color={
                                duesCleared ? "success.main" : "error.main"
                              }
                            >
                              {formatAmount(totalDues)}
                            </Typography>
                          </TableCell>
                        </TableRow>
                      </TableBody>
                    </Table>

                    <Divider sx={{ my: 2 }} />

                    {duesCleared ? (
                      <Box>
                        <Alert severity="success" sx={{ mb: 2 }}>
                          All dues are cleared. You can now empty this property
                          and assign a new tenant.
                        </Alert>

                        <CustomBtn
                          variant="contained"
                          color="secondary"
                          fullWidth
                          startIcon={<CleaningServices />}
                          click={() => setConfirmEmpty(true)}
                          sx={{
                            py: 1.3,
                            borderRadius: 2,
                            fontWeight: 800,
                            color: "#222",
                            "&:hover": {
                              bgcolor: "secondary.dark",
                            },
                          }}
                          data="Empty Property"
                        />
                      </Box>
                    ) : (
                      <Alert severity="error" icon={<Lock />}>
                        You cannot empty this property until all outstanding
                        rent and bill dues are cleared.
                      </Alert>
                    )}
                  </Paper>
                )}

                {/* VACANT PROPERTY: ASSIGN TENANT */}

                {!isOccupied && (
                  <Paper
                    variant="outlined"
                    sx={{
                      mt: 3,
                      p: { xs: 2, md: 3 },
                      borderRadius: 2.5,
                    }}
                  >
                    <Stack
                      direction="row"
                      alignItems="center"
                      gap={1.5}
                      mb={1}
                    >
                      <PersonAdd color="secondary" />

                      <Typography variant="h6" fontWeight={800}>
                        Assign New Tenant
                      </Typography>
                    </Stack>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      mb={3}
                    >
                      Select an existing registered tenant and enter the
                      tenancy and initial payment details.
                    </Typography>

                    <Grid container spacing={2.5}>
                      {/* TENANT */}

                      <Grid item xs={12}>
                        <RegisterTenant
                          items={availableTenants}
                          defaultValue={selectedTenant}
                          name="Property"
                          label="Registered Tenant"
                          GetSelectedValue={(value) =>
                            setSelectedTenant(value[0])
                          }
                        />
                      </Grid>

                      {selectedTenantData && (
                        <Grid item xs={12}>
                          <Alert severity="success" icon={<Person />}>
                            Selected tenant:{" "}
                            <strong>{selectedTenantData.name}</strong>
                            {" — "}
                            Tenant ID: {selectedTenantData.id}
                          </Alert>
                        </Grid>
                      )}

                      {/* STARTING DATE USING FULLDATE */}

                      <Grid item xs={12} md={6}>
                        <FullDate
                          name="startDate"
                          // data="Tenancy Starting Date"/
                          throwfullevent={(date) => {
                            if (!date || !date.isValid()) return;

                            setStartDate(date.format("YYYY-MM-DD"));
                            setPartialRent("");
                          }}
                        />
                      </Grid>

                      {/* MONTHLY RENT */}

                      <Grid item xs={12} md={6} pt={2}>
                        <br />
                        <TextField
                          fullWidth
                          type="number"
                          label="Monthly Rent"
                          value={monthlyRent}
                          // mt={8}
                          onChange={(event) => {
                            setMonthlyRent(event.target.value);
                            setPartialRent("");
                          }}
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Payments />
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>

                      {/* REMAINING DAYS RENT */}

                      <Grid item xs={12}>
                        <Paper
                          sx={{
                            p: 2,
                            borderRadius: 2,
                            bgcolor: "action.hover",
                          }}
                        >
                          <Typography
                            variant="subtitle2"
                            color="text.secondary"
                            mb={1}
                          >
                            Remaining Days Rent
                          </Typography>

                          <Typography
                            variant="h5"
                            fontWeight={800}
                            color="secondary.main"
                          >
                            {formatAmount(calculatedPartialRent)}
                          </Typography>

                          {shamsiDetails ? (
                            <Stack spacing={0.5} mt={1}>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Afghan Date:{" "}
                                <strong>
                                  {shamsiDetails.day}{" "}
                                  {shamsiDetails.monthName}{" "}
                                  {shamsiDetails.year}
                                </strong>
                              </Typography>

                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Days in Month:{" "}
                                <strong>
                                  {shamsiDetails.daysInMonth}
                                </strong>
                              </Typography>

                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Remaining Days:{" "}
                                <strong>
                                  {shamsiDetails.remainingDays}
                                </strong>
                              </Typography>
                            </Stack>
                          ) : (
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Select a starting date to calculate partial rent.
                            </Typography>
                          )}
                        </Paper>
                      </Grid>

                      {/* EDITABLE PARTIAL RENT */}

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          type="number"
                          label="Extra Amount For Days (Editable)"
                          value={
                            partialRent === ""
                              ? calculatedPartialRent
                              : partialRent
                          }
                          onChange={(event) =>
                            setPartialRent(event.target.value)
                          }
                          helperText="You can change the calculated amount if you have agreed on a different amount."
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Payments />
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>

                      {/* AGREEMENT NUMBER */}

                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          type="number"
                          label="Agreement Number"
                          value={agreementNumber}
                          onChange={(event) =>
                            setAgreementNumber(event.target.value)
                          }
                          InputProps={{
                            startAdornment: (
                              <InputAdornment position="start">
                                <Payments />
                              </InputAdornment>
                            ),
                          }}
                        />
                      </Grid>

                      {/* TOTAL INITIAL PAYMENT */}

                      <Grid item xs={12}>
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 2.5,
                            borderRadius: 2,
                            borderColor: "secondary.main",
                          }}
                        >
                          <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                            flexWrap="wrap"
                            gap={1}
                          >
                            <Box>
                              <Typography
                                variant="body2"
                                color="text.secondary"
                              >
                                Total Initial Payment
                              </Typography>

                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Partial month rent
                              </Typography>
                            </Box>

                            <Typography
                              variant="h5"
                              fontWeight={900}
                              color="secondary.main"
                            >
                              {formatAmount(
                                partialRent === ""
                                  ? calculatedPartialRent
                                  : Number(partialRent || 0)
                              )}
                            </Typography>
                          </Stack>
                        </Paper>
                      </Grid>

                      {/* AGREEMENT DOCUMENT */}

                      <Grid item xs={12}>
                        <Fileimage
                          GetSelectedValue={(e) => setImage(e[0])}
                        />
                      </Grid>

                      {/* ASSIGN BUTTON */}

                      <Grid item xs={12}>
                        <CustomBtn
                          click={handleAssignTenant}
                          data="Assign Tenant & Record Payment"
                        />
                      </Grid>
                    </Grid>
                  </Paper>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* FEEDBACK */}

          {message && (
            <Alert
              severity={message.type}
              onClose={() => setMessage(null)}
              sx={{ mt: 3, borderRadius: 2 }}
            >
              {message.text}
            </Alert>
          )}
        </Box>
      </Paper>

      {/* TERMINATION DIALOG */}

      <Dialog
        open={confirmEmpty}
        onClose={() => setConfirmEmpty(false)}
        maxWidth="xs"
        fullWidth
        PaperProps={{
          sx: {
            borderRadius: 3,
            p: 1,
          },
        }}
      >
        <DialogTitle sx={{ fontWeight: 800 }}>
          Confirm Property Vacating
        </DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to empty{" "}
            <strong>{currentProperty?.name}</strong> and remove the current
            tenant association for{" "}
            <strong>{currentProperty?.tenant_name}</strong>?
          </DialogContentText>

          <Alert severity="warning" sx={{ mt: 2 }}>
            This action will mark the property as vacant. You can then assign
            a new registered tenant.
          </Alert>

          <Box sx={{ width: "100%", mt: 2 }}>
            <Typography fontSize={14} fontWeight={700} mb={1}>
              Termination Reason{" "}
              <span style={{ color: "red" }}>*</span>
            </Typography>

            <TextField
              fullWidth
              multiline
              minRows={4}
              maxRows={6}
              placeholder="Explain why this agreement is being terminated..."
              value={terminationReason}
              onChange={(e) => setTerminationReason(e.target.value)}
              sx={{
                "& .MuiOutlinedInput-root": {
                  borderRadius: "12px",
                  backgroundColor: "#fafafa",
                  fontSize: "13px",
                  "& fieldset": {
                    borderColor: "#e0e0e0",
                  },
                  "&:hover fieldset": {
                    borderColor: "#ffaf00",
                  },
                  "&.Mui-focused fieldset": {
                    borderColor: "#ffaf00",
                  },
                },
              }}
            />
          </Box>
        </DialogContent>

        <DialogActions sx={{ px: 2, pb: 2 }}>
          <Button
            onClick={() => setConfirmEmpty(false)}
            color="inherit"
            sx={{ fontWeight: 700 }}
          >
            Cancel
          </Button>

          <CustomBtn
            click={() => empty(currentProperty)}
            data="Yes, Empty Property"
            style={{
              maxWidth: "250px",
            }}
          />
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TenantAssignment;

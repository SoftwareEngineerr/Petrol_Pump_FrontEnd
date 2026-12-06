
import React, {
  useEffect,
  useMemo,
  useState,
  useCallback,
} from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Divider,
  Grid,
  Paper,
  Stack,
  Tabs,
  Tab,
  Typography,
  TextField,
  Dialog,
  DialogTitle,
  IconButton,
  DialogContent,
  MenuItem,
} from "@mui/material";

import {
  AccountBalanceWalletRounded,
  HomeWorkRounded,
  PaymentsRounded,
  ReceiptLongRounded,
  RefreshRounded,
  CategoryRounded,
  CloseFullscreenOutlined,
} from "@mui/icons-material";

import { AnimatePresence } from "framer-motion";

import {
  CustomSelectWithIcon,
  TenantcustomSelect,
  TenantWithProperty,
} from "../../../components/select/selectOnObject";

import { GetRequest } from "../../../redux/actions/GetRequest";
import { PostRequest } from "../../../redux/actions/PostRequest";

import { useDispatch, useSelector } from "react-redux";

import { CustomBtn } from "../../../components/button/button";

import Receipt from "./components/Receipt";
import PropertyDetails from "./components/PropertyDetails";
import PaymentOverview from "./components/PaymentOverview";
import PaymentHistory from "./components/PaymentHistory";
import AgreementHistory from "./components/AgreementHistory";
import SectionHeader from "./components/SectionHeader";

// -----------------------------------------------------
// HELPERS
// -----------------------------------------------------

const getRecords = (records) => {
  if (Array.isArray(records)) return records;

  if (typeof records === "string") {
    try {
      const parsed = JSON.parse(records);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  return [];
};

const getApiData = (response) => {
  return (
    response?.data?.data ??
    response?.data ??
    response?.payload?.data ??
    response?.payload ??
    response
  );
};

// -----------------------------------------------------
// PAYMENT CATEGORIES
// -----------------------------------------------------

const PAYMENT_CATEGORIES = {
  rent: {
    label: "Rent",
    icon: <HomeWorkRounded />,
  },

  bill: {
    label: "Bill",
    icon: <ReceiptLongRounded />,
  },
};

// -----------------------------------------------------
// MAIN COMPONENT
// -----------------------------------------------------

const PaymentCollection = () => {
  const dispatch = useDispatch();

  const api = useSelector((state) => state.Api);

  const token = JSON.parse(
    sessionStorage.getItem("User_Data") || "{}"
  )?.token;

  // ---------------------------------------------------
  // STATES
  // ---------------------------------------------------

  const [paymentType, setPaymentType] = useState("");

  // Rent: agreement_id
  // Bill: property_id
  const [selectedProperty, setSelectedProperty] = useState("");

  const [financialDetails, setFinancialDetails] = useState(null);

  const [properties, setProperties] = useState([]);

  const [details, setDetails] = useState(null);

  const [agreementHistory, setAgreementHistory] = useState([]);

  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [errorMessage, setErrorMessage] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  // Payment form
  const [paymentAmount, setPaymentAmount] = useState("");
  const [paymentNote, setPaymentNote] = useState("");
  const [currentUnits, setCurrentUnits] = useState("");
  const [billType, setBillType] = useState("BILL");

  // UI
  const [activeTab, setActiveTab] = useState(0);

  // Receipt
  const [open, setOpen] = useState(false);
  const [selectedRow, setSelectedRow] = useState(null);

  // ---------------------------------------------------
  // CATEGORY
  // ---------------------------------------------------

  const isRent = paymentType === "rent";
  const isBill = paymentType === "bill";

  const currentCategory = paymentType
    ? PAYMENT_CATEGORIES[paymentType]
    : null;

  // ---------------------------------------------------
  // LOAD PROPERTIES
  // ---------------------------------------------------

  const loadProperties = useCallback(async () => {
    if (!api?.Listproperties) return;

    try {
      const response = await dispatch(
        GetRequest(api.Listproperties, token, "show")
      );

      const data = getApiData(response);

      setProperties(
        Array.isArray(data)
          ? data
          : data?.data || []
      );
    } catch (error) {
      console.error("Properties loading failed:", error);
      setProperties([]);
    }
  }, [dispatch, api?.Listproperties, token]);

  useEffect(() => {
    loadProperties();
  }, [loadProperties]);

  // ---------------------------------------------------
  // LOAD FINANCIAL DETAILS
  // ---------------------------------------------------

  const loadDetails = useCallback(async () => {
    if (!selectedProperty || !paymentType) {
      setFinancialDetails(null);
      return;
    }

    const endpoint = isBill
      ? api?.ShowBillDetails
      : api?.FinancialDetails;

    if (!endpoint) {
      setFinancialDetails(null);

      setErrorMessage(
        isBill
          ? "Bill details API URL is missing."
          : "Rent financial details API URL is missing."
      );

      return;
    }

    setLoading(true);
    setErrorMessage("");

    try {
      const response = await dispatch(
        GetRequest(
          `${endpoint}/${selectedProperty}`,
          token,
          "welcome"
        )
      );

      const data = getApiData(response);

      if (data?.success === false) {
        throw new Error(
          data.message || "Failed to load financial details."
        );
      }

      // Agreement validation is ONLY for rent.
      if (isRent && !data?.agreement_id) {
        throw new Error("Agreement details were not found.");
      }

      setFinancialDetails({
        ...data,
        rent_records: getRecords(data.rent_records),
        property_bill_records: getRecords(
          data.property_bill_records
        ),
      });
    } catch (error) {
      console.error("Financial details error:", error);

      setFinancialDetails(null);

      setErrorMessage(
        error?.message || "Unable to load financial details."
      );
    } finally {
      setLoading(false);
    }
  }, [
    dispatch,
    selectedProperty,
    paymentType,
    isRent,
    isBill,
    api?.ShowBillDetails,
    api?.FinancialDetails,
    token,
  ]);

  useEffect(() => {
    loadDetails();
  }, [loadDetails]);

  // ---------------------------------------------------
  // CATEGORY CHANGE
  // ---------------------------------------------------

  const handleCategoryChange = (value) => {
    setPaymentType(value);

    setSelectedProperty("");
    setFinancialDetails(null);
    setAgreementHistory([]);
    setDetails(null);

    setErrorMessage("");
    setSubmitMessage("");
    setSubmitError("");

    setPaymentAmount("");
    setPaymentNote("");
    setCurrentUnits("");
    setBillType("BILL");

    setOpen(false);
    setSelectedRow(null);
  };

  // ---------------------------------------------------
  // RENT PROPERTY DETAILS
  // ---------------------------------------------------

  const newloaddetails = (event) => {
    setDetails(event);
  };

  // ---------------------------------------------------
  // PROPERTY CHANGE
  // ---------------------------------------------------

  const handlePropertyChange = async (value) => {
    setFinancialDetails(null);
    setErrorMessage("");
    setSubmitMessage("");
    setSubmitError("");
    setAgreementHistory([]);

    setOpen(false);
    setSelectedRow(null);

    if (!value) {
      setSelectedProperty("");
      return;
    }

    // BILL: use property_id directly.
    // Do not load agreement history.
    if (isBill) {
      setSelectedProperty(value);
      return;
    }

    // RENT: find agreement ID for selected property.
    const selectedAgreement = details?.find(
      (item) => item.property_id == value
    );

    if (!selectedAgreement?.agreement_id) {
      setSelectedProperty("");

      setErrorMessage(
        "No agreement found for the selected property."
      );

      return;
    }

    const agreementId = selectedAgreement.agreement_id;

    setSelectedProperty(agreementId);

    // Load agreement history ONLY for rent.
    try {
      if (api?.ShowAgreement) {
        const history = await dispatch(
          GetRequest(
            `${api.ShowAgreement}${value}`,
            token,
            "welcomes"
          )
        );

        const historyData = getApiData(history);

        setAgreementHistory(
          Array.isArray(historyData)
            ? historyData
            : []
        );
      }
    } catch (error) {
      console.error("Agreement history error:", error);
      setAgreementHistory([]);
    }
  };

  // ---------------------------------------------------
  // PAYMENT HISTORY
  // ---------------------------------------------------

  const paymentHistory = useMemo(() => {
    if (!financialDetails || !paymentType) {
      return [];
    }

    return isRent
      ? financialDetails.rent_records || []
      : financialDetails.property_bill_records || [];
  }, [financialDetails, paymentType, isRent]);

  // ---------------------------------------------------
  // FINANCIAL CALCULATIONS
  // ---------------------------------------------------

  const currentFinancial = useMemo(() => {
    if (!financialDetails || !paymentType) {
      return {
        totalPayIn: 0,
        totalPayOut: 0,
        outstandingAmount: 0,
        advanceBalance: 0,
      };
    }

    const totalPayIn = Number(
      isRent
        ? financialDetails.rent_total_pay_in
        : financialDetails.bill_total_pay_in
    ) || 0;

    const totalPayOut = Number(
      isRent
        ? financialDetails.rent_total_pay_out
        : financialDetails.bill_total_pay_out
    ) || 0;

    return {
      totalPayIn,
      totalPayOut,

      outstandingAmount: Math.max(
        totalPayOut - totalPayIn,
        0
      ),

      advanceBalance: Math.max(
        totalPayIn - totalPayOut,
        0
      ),
    };
  }, [financialDetails, paymentType, isRent]);

  // ---------------------------------------------------
  // SUBMIT PAYMENT
  // ---------------------------------------------------

  const handleSubmitPayment = async (event) => {
    event?.preventDefault?.();

    setSubmitMessage("");
    setSubmitError("");

    if (!selectedProperty) {
      setSubmitError("Please select a property.");
      return;
    }

    if (isRent && !financialDetails?.agreement_id) {
      setSubmitError(
        "Agreement information is missing. Please reload the details."
      );
      return;
    }

    if (!isRent && !isBill) {
      setSubmitError("Please select a payment category.");
      return;
    }

    const amount = Number(paymentAmount);

    if (!Number.isFinite(amount) || amount <= 0) {
      setSubmitError(
        "Enter a valid payment amount greater than zero."
      );
      return;
    }

    if (
      isBill &&
      currentUnits !== "" &&
      (
        !Number.isFinite(Number(currentUnits)) ||
        Number(currentUnits) < 0
      )
    ) {
      setSubmitError("Please enter valid current units.");
      return;
    }

    const endpoint = isRent
      ? (
          api?.AddBill ||
          api?.RentPayment ||
          api?.AddRent
        )
      : (
          api?.AddPropertyBill ||
          api?.AddBill
        );

    if (!endpoint) {
      setSubmitError(
        isRent
          ? "Rent payment API endpoint is missing."
          : "Bill payment API endpoint is missing."
      );
      return;
    }

    // Backend generates Afghan date itself.
    // Keep the payload consistent with AddPropertyPayment.
    const payload = isRent
      ? {
          selectedProperty: Number(selectedProperty),
          paymentAmount: amount,
          paymentNote: paymentNote.trim(),
          type: "rent",
        }
      : {
          selectedProperty: Number(selectedProperty),
          paymentAmount: amount,
          paymentNote: paymentNote.trim(),
          type: "bill",
        };

    console.log("Payment endpoint:", endpoint);
    console.log("Payment category:", paymentType);
    console.log("Payment payload:", payload);

    setSubmitting(true);

    try {
      const response = await dispatch(
        PostRequest(endpoint, token, payload)
      );

      console.log("Payment server response:", response);

      const data = getApiData(response);

      if (
        response?.error ||
        data?.success === false ||
        data?.status === false
      ) {
        throw new Error(
          data?.message ||
          response?.message ||
          "Payment submission failed."
        );
      }

      setSubmitMessage(
        `${currentCategory.label} payment submitted successfully.`
      );

      setPaymentAmount("");
      setPaymentNote("");
      setCurrentUnits("");

      await loadDetails();

    } catch (error) {
      console.error("Payment submission error:", error);

      setSubmitError(
        error?.message || "Unable to submit payment."
      );
    } finally {
      setSubmitting(false);
    }
  };

  // ---------------------------------------------------
  // RECEIPT
  // ---------------------------------------------------

  const closeReceipt = () => {
    setOpen(false);
    setSelectedRow(null);
  };

  // Both Rent and Bill can open receipts.
  const lookatproperty = (params) => {
    if (!params) return;

    setSelectedRow(params);
    setOpen(true);
  };

  const selectedData = financialDetails;

  // ---------------------------------------------------
  // MAIN UI
  // ---------------------------------------------------

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#F8FAFC",
        p: { xs: 1.5, md: 3 },
      }}
    >
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 1600,
          mx: "auto",
          p: { xs: 1.5, md: 3 },
          borderRadius: 3,
          border: "1px solid #E8EDF3",
        }}
      >
        {/* HEADER */}

        <Stack
          direction={{ xs: "column", sm: "row" }}
          justifyContent="space-between"
          alignItems={{ xs: "flex-start", sm: "center" }}
          gap={2}
          mb={3}
        >
          <Box>
            <Stack
              direction="row"
              alignItems="center"
              spacing={1}
            >
              <Box
                sx={{
                  width: 44,
                  height: 44,
                  borderRadius: 2.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "#EFF6FF",
                  color: "#2563EB",
                }}
              >
                <AccountBalanceWalletRounded />
              </Box>

              <Box>
                <Typography
                  variant="h5"
                  fontWeight={800}
                  color="#1E293B"
                >
                  Payment Collection
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  Manage property rent and bill transactions
                </Typography>
              </Box>
            </Stack>
          </Box>

          <Button
            variant="outlined"
            startIcon={<RefreshRounded />}
            disabled={!selectedProperty || loading}
            onClick={loadDetails}
            sx={{
              borderRadius: 2,
              textTransform: "none",
              fontWeight: 700,
            }}
          >
            Refresh Data
          </Button>
        </Stack>

        <Divider sx={{ mb: 3 }} />

        {/* TABS */}

        <Tabs
          value={activeTab}
          onChange={(e, value) => setActiveTab(value)}
          variant="fullWidth"
          sx={{
            mb: 3,
            "& .MuiTab-root": {
              textTransform: "none",
              fontWeight: 700,
              fontSize: 14,
              minHeight: 48,
            },
          }}
        >
          <Tab
            icon={<PaymentsRounded />}
            iconPosition="start"
            label="Received Payments"
          />
        </Tabs>

        <AnimatePresence mode="wait">
          {activeTab === 0 && (
            <Stack spacing={3}>

              {/* SELECTION PANEL */}

              <Paper
                sx={{
                  p: { xs: 2, md: 2.5 },
                  borderRadius: 3,
                  border: "1px solid #E8EDF3",
                  boxShadow:
                    "0 3px 14px rgba(15,23,42,0.035)",
                }}
              >
                <Stack spacing={2}>
                  <Box>
                    <Typography
                      variant="h6"
                      fontWeight={800}
                      color="#1E293B"
                    >
                      Select Payment Details
                    </Typography>

                    <Typography
                      variant="body2"
                      color="text.secondary"
                      mt={0.5}
                    >
                      Choose a payment category and property.
                    </Typography>
                  </Box>

                  <Divider />

                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <CustomSelectWithIcon
                        name="Type"
                        value={paymentType}
                        category="Category"
                        icon={<CategoryRounded />}
                        GetSelectedValue={(value) =>
                          handleCategoryChange(value[0])
                        }
                        required
                        items={[
                          {
                            name: "Rent",
                            value: "rent",
                          },
                          {
                            name: "Bill",
                            value: "bill",
                          },
                        ]}
                      />
                    </Grid>

                    <Grid item xs={12} md={6}>

                      {
                      
                      paymentType ?
                      isBill ? (
                        <TenantcustomSelect
                          items={properties}
                          defaultValue={selectedProperty}
                          name="Property"
                          label="Select a property"
                          GetSelectedValue={(value) =>
                            handlePropertyChange(value[0])
                          }
                        />
                      ) : (
                        <TenantWithProperty
                          name="Property"
                          value={selectedProperty}
                          disabled={!isRent}
                          newloaddetails={newloaddetails}
                          GetSelectedValue={(value) =>
                            handlePropertyChange(value[0])
                          }
                          required
                        />
                      )
                      :
                      null
                    }
                    </Grid>
                  </Grid>

                  {!paymentType && (
                    <Alert severity="info">
                      Select a payment category first.
                    </Alert>
                  )}

                  {paymentType && !selectedProperty && (
                    <Alert severity="info">
                      {isRent
                        ? "Select a property agreement to load rent details."
                        : "Select a property to load bill details."}
                    </Alert>
                  )}
                </Stack>
              </Paper>

              {/* LOADING */}

              {loading && (
                <Paper
                  sx={{
                    p: 5,
                    borderRadius: 3,
                    textAlign: "center",
                    border: "1px solid #E8EDF3",
                  }}
                >
                  <CircularProgress size={35} />

                  <Typography
                    mt={2}
                    fontWeight={650}
                    color="text.secondary"
                  >
                    Loading financial records...
                  </Typography>
                </Paper>
              )}

              {/* ERROR */}

              {!loading && errorMessage && (
                <Alert
                  severity="error"
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      onClick={loadDetails}
                    >
                      Retry
                    </Button>
                  }
                >
                  {errorMessage}
                </Alert>
              )}

              {/* FINANCIAL DETAILS */}

              {!loading &&
                selectedData &&
                currentCategory && (
                  <Stack spacing={2.5}>

                    {/* RENT PROPERTY DETAILS */}

                    {isRent && (
                      <PropertyDetails data={selectedData} />
                    )}

                    {/* BILL PROPERTY DETAILS - NO TENANT/AGREEMENT */}

                    {isBill && (
                      <Paper
                        sx={{
                          p: 2.5,
                          borderRadius: 3,
                          border: "1px solid #E8EDF3",
                          boxShadow:
                            "0 3px 14px rgba(15,23,42,0.035)",
                        }}
                      >
                        <SectionHeader
                          icon={<HomeWorkRounded />}
                          title="Property Information"
                          subtitle="Bill payments are recorded directly against this property."
                        />

                        <Grid container spacing={2}>
                          <Grid item xs={12} sm={6}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Property Name
                            </Typography>

                            <Typography fontWeight={700}>
                              {selectedData.property_name || "-"}
                            </Typography>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Property Code
                            </Typography>

                            <Typography fontWeight={700}>
                              {selectedData.property_code || "-"}
                            </Typography>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Property ID
                            </Typography>

                            <Typography fontWeight={700}>
                              {selectedData.property_id || selectedProperty}
                            </Typography>
                          </Grid>

                          <Grid item xs={12} sm={6}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Owner
                            </Typography>

                            <Typography fontWeight={700}>
                              {selectedData.owner_name || "-"}
                            </Typography>
                          </Grid>

                          <Grid item xs={12}>
                            <Typography
                              variant="caption"
                              color="text.secondary"
                            >
                              Address
                            </Typography>

                            <Typography fontWeight={700}>
                              {selectedData.address || "-"}
                            </Typography>
                          </Grid>
                        </Grid>
                      </Paper>
                    )}

                    {/* PAYMENT OVERVIEW */}

                    <PaymentOverview
                      outstandingAmount={
                        currentFinancial.outstandingAmount
                      }
                      totalPayIn={currentFinancial.totalPayIn}
                      totalPayOut={currentFinancial.totalPayOut}
                      advanceBalance={
                        currentFinancial.advanceBalance
                      }
                      monthlyRent={
                        isRent
                          ? selectedData.rent_amount
                          : 0
                      }
                      category={currentCategory}
                    />

                    {/* PAYMENT FORM */}

                    <Paper
                      component="form"
                      onSubmit={handleSubmitPayment}
                      sx={{
                        p: { xs: 2, md: 2.5 },
                        borderRadius: 3,
                        border: "1px solid #E8EDF3",
                        boxShadow:
                          "0 3px 14px rgba(15,23,42,0.035)",
                      }}
                    >
                      <SectionHeader
                        icon={currentCategory.icon}
                        title={`Collect ${currentCategory.label} Payment`}
                        subtitle={
                          isRent
                            ? "Collect payment using the agreement ID."
                            : "Collect payment directly against the property ID."
                        }
                      />

                      {submitMessage && (
                        <Alert severity="success" sx={{ mb: 2 }}>
                          {submitMessage}
                        </Alert>
                      )}

                      {submitError && (
                        <Alert severity="error" sx={{ mb: 2 }}>
                          {submitError}
                        </Alert>
                      )}

                      <Grid container spacing={2}>

                        {/* BILL FIELDS */}

                        {/* PAYMENT AMOUNT */}

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            required
                            type="number"
                            label="Received Amount"
                            value={paymentAmount}
                            onChange={(e) =>
                              setPaymentAmount(e.target.value)
                            }
                            inputProps={{
                              min: 0.01,
                              step: "0.01",
                            }}
                          />
                        </Grid>

                        {/* NOTE */}

                        <Grid item xs={12}>
                          <TextField
                            fullWidth
                            label="Note (optional)"
                            value={paymentNote}
                            onChange={(e) =>
                              setPaymentNote(e.target.value)
                            }
                            multiline
                            minRows={2}
                          />
                        </Grid>

                        {/* SUBMIT */}

                        <Grid item xs={12}>
                          <Stack
                            direction={{
                              xs: "column",
                              sm: "row",
                            }}
                            alignItems={{
                              xs: "stretch",
                              sm: "center",
                            }}
                            justifyContent="space-between"
                            gap={1.5}
                          >
                            {isRent && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Agreement:{" "}
                                {financialDetails.agreement_number ||
                                  financialDetails.agreement_id}
                              </Typography>
                            )}

                            {isBill && (
                              <Typography
                                variant="caption"
                                color="text.secondary"
                              >
                                Property ID: {selectedProperty}
                              </Typography>
                            )}

                            <CustomBtn
                              type="submit"
                              disabled={submitting || loading}
                              data={
                                submitting
                                  ? "Submitting..."
                                  : `Submit ${currentCategory.label} Payment`
                              }
                            />
                          </Stack>
                        </Grid>
                      </Grid>
                    </Paper>

                    {/* AGREEMENT HISTORY - RENT ONLY */}

                    {isRent && (
                      <AgreementHistory
                        payments={agreementHistory || []}
                      />
                    )}

                    {/* PAYMENT HISTORY - RENT OR BILL */}

                    <PaymentHistory
                      payments={paymentHistory}
                      category={currentCategory}
                      lookatproperty={lookatproperty}
                    />

                  </Stack>
                )}
            </Stack>
          )}
        </AnimatePresence>
      </Paper>

      {/* RENT AND BILL RECEIPT DIALOG */}

      {selectedRow && (
        <Dialog
          open={open}
          onClose={closeReceipt}
          maxWidth="md"
          fullWidth
        >
          <DialogTitle
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            {isBill
              ? "Bill Payment Receipt"
              : "Rent Payment Receipt"}

            <IconButton onClick={closeReceipt}>
              <CloseFullscreenOutlined />
            </IconButton>
          </DialogTitle>

          <DialogContent>
            {/* CUSTOMER COPY */}

            <Receipt
              paymentType={paymentType}
              getaggree={selectedProperty}
              financialDetails={financialDetails}
              details={details}
              data={selectedRow}
              text={"کرایه دار"}
            />

            <Divider sx={{ my: 3 }} />

            {/* OWNER COPY */}

            <Receipt
              paymentType={paymentType}
              getaggree={selectedProperty}
              financialDetails={financialDetails}
              details={details}
              data={selectedRow}
              text="مالک"
            />
          </DialogContent>
        </Dialog>
      )}
    </Box>
  );
};

export default PaymentCollection;

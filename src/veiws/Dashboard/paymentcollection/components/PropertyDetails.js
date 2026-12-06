import React from "react";
import { Alert, Box, Chip, Grid, Paper, Stack, Typography } from "@mui/material";
import {
  ApartmentRounded,
  HomeWorkRounded,
  PersonRounded,
  PhoneRounded,
  LocationOnRounded,
  CalendarMonthRounded,
} from "@mui/icons-material";
import AfghanDate from "../../../../components/Date/afghanDate";

const sectionPaperStyle = {
  p: { xs: 2, md: 2.5 },
  borderRadius: 3,
  border: "1px solid #E8EDF3",
  boxShadow: "0 3px 14px rgba(15, 23, 42, 0.035)",
  height: "100%",
};

const sectionTitleStyle = {
  fontWeight: 750,
  color: "#1E293B",
  fontSize: "1rem",
};

const formatAmount = (amount) =>
  Number(amount || 0).toLocaleString("en-US", { maximumFractionDigits: 2 });

const SectionHeader = ({
  icon,
  title,
  subtitle,
  action,
}) => (
  <Stack
    direction="row"
    alignItems="center"
    justifyContent="space-between"
    flexWrap="wrap"
    gap={1}
    mb={2.5}
  >
    <Stack direction="row" alignItems="center" spacing={1.2}>
      <Box
        sx={{
          width: 40,
          height: 40,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#2563EB",
          backgroundColor: "#EFF6FF",
        }}
      >
        {icon}
      </Box>

      <Box>
        <Typography sx={sectionTitleStyle}>
          {title}
        </Typography>

        {subtitle && (
          <Typography variant="caption" color="text.secondary">
            {subtitle}
          </Typography>
        )}
      </Box>
    </Stack>

    {action}
  </Stack>
);

const InformationItem = ({
  label,
  value,
  icon,
}) => (
  <Stack spacing={0.6}>
    <Stack direction="row" alignItems="center" spacing={0.7}>
      {icon && (
        <Box sx={{ color: "#94A3B8", display: "flex" }}>
          {icon}
        </Box>
      )}

      <Typography
        variant="caption"
        color="text.secondary"
        fontWeight={500}
      >
        {label}
      </Typography>
    </Stack>

    <Typography
      variant="body2"
      fontWeight={650}
      color="#334155"
      sx={{ overflowWrap: "anywhere" }}
    >
      {value === null || value === undefined || value === ""
        ? "-"
        : value}
    </Typography>
  </Stack>
);

const PropertyInformation = ({ data }) => (
  <Paper sx={sectionPaperStyle}>
    <SectionHeader
      icon={<ApartmentRounded />}
      title="Property Information"
      subtitle="Details about the selected property"
      action={
        <Chip
          label={data.property_type || "Property"}
          size="small"
          sx={{
            backgroundColor: "#F1F5F9",
            color: "#475569",
            fontWeight: 700,
          }}
        />
      }
    />

    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Property Name"
          value={data.property_name}
          icon={<HomeWorkRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Property Code"
          value={data.property_code}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Property Type"
          value={data.property_type}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Monthly Rent"
          value={formatAmount(data.rent_amount)}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Owner Name"
          value={data.owner_name}
          icon={<PersonRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Owner Phone"
          value={data.owner_phone}
          icon={<PhoneRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Address"
          value={data.property_address}
          icon={<LocationOnRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Property Status"
          value={data.property_status}
        />
      </Grid>
    </Grid>
  </Paper>
);

const TenantInformation = ({ data }) => (
  <Paper sx={sectionPaperStyle}>
    <SectionHeader
      icon={<PersonRounded />}
      title="Tenant & Agreement Information"
      subtitle="Tenant and rental agreement details"
      action={
        <Chip
          label={data.agreement_number || `Agreement #${data.agreement_id}`}
          size="small"
          color="primary"
          variant="outlined"
        />
      }
    />

    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Tenant Name"
          value={data.tenant_P_name || "Not provided by API"}
          icon={<PersonRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Tenant Phone"
          value={data.tenant_phone || "Not provided by API"}
          icon={<PhoneRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Agreement Start"
          value={<AfghanDate date={data.start_date} />}
          icon={<CalendarMonthRounded fontSize="small" />}
        />
        

      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Agreement Termination"
          value={<AfghanDate date={data.termination_date} />}
          icon={<CalendarMonthRounded fontSize="small" />}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Security Deposit"
          value={formatAmount(data.security_deposit)}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Billing Cycle"
          value={data.billing_cycle}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Payment Due Day"
          value={data.payment_due_day}
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <InformationItem
          label="Termination Reason"
          value={data.termination_reason}
        />
      </Grid>
    </Grid>

    {data.tenant_name === undefined && (
      <Alert severity="info" sx={{ mt: 2 }}>
        Your current financial API does not return tenant information.
        Add a tenant JOIN to display the actual tenant details.
      </Alert>
    )}
  </Paper>
);

export default function PropertyDetails({ data }) {
  if (!data) return null;

  return (
    <Stack spacing={2.5}>
      <PropertyInformation data={data} />
      <TenantInformation data={data} />
    </Stack>
  );
}

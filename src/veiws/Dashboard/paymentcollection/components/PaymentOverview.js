import React from "react";
import { Box, Grid, Paper, Stack, Typography } from "@mui/material";
import {
  AccountBalanceWalletRounded,
  CheckCircleRounded,
  HomeWorkRounded,
  SavingsRounded,
  TrendingUpRounded,
  WalletRounded,
} from "@mui/icons-material";

const sectionTitleStyle = { fontWeight: 750, color: "#1E293B", fontSize: "1rem" };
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

const PaymentStatCard = ({
  title,
  amount,
  icon,
  background,
  color,
  description,
}) => (
  <Paper
    sx={{
      p: 2.2,
      height: "100%",
      borderRadius: 3,
      backgroundColor: background,
      border: "1px solid",
      borderColor: `${color}25`,
      boxShadow: "none",
      transition: "0.2s",
      "&:hover": {
        transform: "translateY(-3px)",
        boxShadow: "0 8px 20px rgba(15,23,42,0.06)",
      },
    }}
  >
    <Stack
      direction="row"
      justifyContent="space-between"
      alignItems="flex-start"
      mb={2}
    >
      <Typography
        variant="body2"
        color="#475569"
        fontWeight={650}
      >
        {title}
      </Typography>

      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: 2,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: `${color}15`,
          color,
        }}
      >
        {icon}
      </Box>
    </Stack>

    <Typography
      variant="h5"
      fontWeight={800}
      color={color}
      sx={{ mb: 0.5 }}
    >
      {formatAmount(amount)}
    </Typography>

    <Typography variant="caption" color="text.secondary">
      {description}
    </Typography>
  </Paper>
);

const PaymentOverview = ({
  outstandingAmount,
  totalPayIn,
  totalPayOut,
  advanceBalance,
  monthlyRent,
  category,
}) => (
  <Box>
    <SectionHeader
      icon={<WalletRounded />}
      title="Payment Overview"
      subtitle={`Live financial summary for ${category.label.toLowerCase()}`}
    />

    <Grid container spacing={2}>
      <Grid item xs={12} sm={6} md={3}>
        <PaymentStatCard
          title="Outstanding Balance"
          amount={outstandingAmount}
          icon={<AccountBalanceWalletRounded />}
          background="#FFF1F2"
          color="#E11D48"
          description="Amount still pending"
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <PaymentStatCard
          title="Total Received"
          amount={totalPayIn}
          icon={<CheckCircleRounded />}
          background="#ECFDF5"
          color="#059669"
          description="Total money received"
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <PaymentStatCard
          title="Total Pay Out"
          amount={totalPayOut}
          icon={<TrendingUpRounded />}
          background="#EFF6FF"
          color="#2563EB"
          description="Total recorded pay out"
        />
      </Grid>

      <Grid item xs={12} sm={6} md={3}>
        <PaymentStatCard
          title="Advance Balance"
          amount={advanceBalance}
          icon={<SavingsRounded />}
          background="#F5F3FF"
          color="#7C3AED"
          description="Excess received amount"
        />
      </Grid>
    </Grid>

    {category.label === "Rent" && (
      <Paper
        sx={{
          mt: 2,
          p: 2,
          borderRadius: 2.5,
          backgroundColor: "#FFF7E6",
          border: "1px solid #FDE7B2",
          boxShadow: "none",
        }}
      >
        <Stack
          direction="row"
          alignItems="center"
          justifyContent="space-between"
        >
          <Stack direction="row" alignItems="center" spacing={1}>
            <HomeWorkRounded sx={{ color: "#D97706" }} />

            <Typography fontWeight={650} color="#92400E">
              Monthly Rent
            </Typography>
          </Stack>

          <Typography
            fontWeight={800}
            color="#92400E"
            variant="h6"
          >
            {formatAmount(monthlyRent)}
          </Typography>
        </Stack>
      </Paper>
    )}
  </Box>
);

export default PaymentOverview;

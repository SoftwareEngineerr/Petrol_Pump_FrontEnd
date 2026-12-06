import React from "react";
import {
  Box, Chip, Divider, Paper, Stack, Table, TableBody, TableCell,
  TableContainer, TableHead, TableRow, Typography,
} from "@mui/material";
import { HistoryRounded } from "@mui/icons-material";
import AfghanDate from "../../../../components/Date/afghanDate";

const sectionPaperStyle = {
  p: { xs: 2, md: 2.5 }, borderRadius: 3,
  border: "1px solid #E8EDF3",
  boxShadow: "0 3px 14px rgba(15, 23, 42, 0.035)", height: "100%",
};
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

const PaymentHistory = ({
  payments,
  category,
  lookatproperty
}) => (
  <Paper
    sx={{
      ...sectionPaperStyle,
      p: 0,
      overflow: "hidden",
    }}
  >
    <Box sx={{ p: 2.5, pb: 2 }}>
      <SectionHeader
        icon={<HistoryRounded />}
        title={`${category.label} Transaction History`}
        subtitle="Actual transactions retrieved from your database"
        action={
          <Chip
            label={`${payments.length} Records`}
            size="small"
            variant="outlined"
            sx={{ fontWeight: 650 }}
          />
        }
      />
    </Box>

    <Divider />

    <TableContainer sx={{ maxHeight: 450 }}>
      <Table stickyHeader size="medium">
        <TableHead>
          <TableRow
            sx={{
              "& th": {
                backgroundColor: "#F8FAFC",
                color: "#64748B",
                fontWeight: 750,
                whiteSpace: "nowrap",
              },
            }}
          >
            <TableCell>#</TableCell>
            <TableCell>Date</TableCell>
              {category.label !== "Rent"
              ?
                <TableCell>Tenant Name</TableCell>
              :
              null
            }
            <TableCell align="right">Pay In</TableCell>
            <TableCell align="right">Pay Out</TableCell>
            <TableCell>Details</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {payments.length > 0 ? (
            payments.map((payment, index) => (
              <TableRow
                onClick={()=>lookatproperty(payment)}
                key={payment.id}
                hover
                sx={{
                  "&:last-child td": {
                    borderBottom: 0,
                  },
                }}
              >
                <TableCell>{index + 1}</TableCell>

                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {/* <AfghanDate date={} /> */}
                  {payment.afghan_date}
                </TableCell>
                  {category.label !== "Rent"
                    ?
                    <TableCell sx={{ whiteSpace: "nowrap" }}>
                      {payment.tenant_name}
                    </TableCell>
                    :
                    null
                  }

                {/* <TableCell>
                  {category.label === "Rent"
                    ? payment.month || `#${payment.id}`
                    : payment.type || `#${payment.id}`}
                </TableCell> */}

                <TableCell align="right">
                  <Typography
                    fontWeight={700}
                    color="success.main"
                  >
                    {formatAmount(payment.pay_in)}
                  </Typography>
                </TableCell>

                <TableCell align="right">
                  <Typography
                    fontWeight={700}
                    color="error.main"
                  >
                    {formatAmount(payment.pay_out)}
                  </Typography>
                </TableCell>

                <TableCell>
                  {category.label === "Rent" ? (
                    <Stack spacing={0.4}>
                      <Typography variant="caption">
                        Start: 
                        
                        <AfghanDate date={payment.start_date} />
                        {/* {formatDate(payment.)} */}
                      </Typography>


                      {/* {payment.status !== undefined && (
                        <Typography variant="caption" color="text.secondary">
                          Status: {String(payment.status)}
                        </Typography>
                      )} */}
                    </Stack>
                  ) : (
                    <Stack spacing={0.4}>
                      <Typography variant="caption">
                        Amount: {formatAmount(payment.amount)}
                      </Typography>

                      <Typography variant="caption">
                        Current Units: {payment.current_units ?? "-"}
                      </Typography>

                      <Typography variant="caption" color="text.secondary">
                        Record ID: {payment.id}
                      </Typography>
                    </Stack>
                  )}
                </TableCell>
              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={6}
                align="center"
                sx={{ py: 6 }}
              >
                <Stack alignItems="center" spacing={1}>
                  <HistoryRounded
                    sx={{
                      fontSize: 40,
                      color: "#CBD5E1",
                    }}
                  />

                  <Typography
                    color="text.secondary"
                    fontWeight={700}
                  >
                    No {category.label.toLowerCase()} records found
                  </Typography>

                  <Typography
                    variant="caption"
                    color="text.secondary"
                  >
                    Transactions will appear here when available.
                  </Typography>
                </Stack>
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </TableContainer>
  </Paper>
);

export default PaymentHistory;

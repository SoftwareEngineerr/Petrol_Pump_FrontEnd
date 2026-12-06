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

const GetAgreementHistory = ({
  payments,
  category,
}) => {
  console.log(payments)
  return(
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
        title={`Agreement History`}
        subtitle="See all the agreements here"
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
            <TableCell>Tenant Name</TableCell>
            <TableCell>Start Date</TableCell>
            <TableCell>Termination Date</TableCell>
            <TableCell align="right">Termination Reason</TableCell>
            {/* <TableCell align="right">Pay Out</TableCell> */}
            {/* <TableCell>Details</TableCell> */}
            <TableCell>Rent Amount</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {payments.length > 0 ? (
            payments.map((payment, index) => (
              <TableRow
                key={payment.id}
                hover
                sx={{
                  "&:last-child td": {
                    borderBottom: 0,
                  },
                }}
              >
                <TableCell>{(payments.length) - (index )}</TableCell>

                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {payment?.P_name}
                </TableCell>


                <TableCell align="right">
                  <Typography
                    // fontWeight={700}
                    // color="success.main"
                  >
                        <AfghanDate date={payment.agreement_created_at} />
                    
                    {/* {payment?.agreement_created_at} */}
                  </Typography>
                </TableCell>

                <TableCell align="right">
                  <Typography
                    // fontWeight={700}
                    // color="error.main"
                  >
                    {/* {payment?.termination_date || "--"} */}
                  <AfghanDate date={payment.termination_date} />
                  </Typography>
                </TableCell>
                
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {payment?.termination_reason || "--"}
                </TableCell>
                
                <TableCell sx={{ whiteSpace: "nowrap" }}>
                  {payment?.rent_amount}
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
                    {/* No {category.label.toLowerCase()} records found */}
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
)};

export default GetAgreementHistory;

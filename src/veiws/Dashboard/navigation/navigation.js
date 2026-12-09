
import * as React from "react";

import {
  Grid,
  Card,
  CardContent,
  Box,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";

import {
  HomeWork,
  Apartment,
  AccountBalanceWallet,
  PendingActions,
  ReceiptLong,
  RequestQuote,
  Payments,
} from "@mui/icons-material";

import "./navigations.scss";
import ContractComponent from "./contractComponent";

import { useDispatch, useSelector } from "react-redux";
import { GetRequest } from "../../../redux/actions/GetRequest";

export default function NavigationButons() {
  const User_Data = JSON.parse(
    sessionStorage.getItem("User_Data") || "{}"
  );

  const dispatch = useDispatch();

  const [properties, setProperties] = React.useState(null);

  const api = useSelector((state) => state.Api.Summary);

  const token =
    JSON.parse(sessionStorage.getItem("User_Data"))?.token ||
    undefined;

  const loadproperties = async () => {
    try {
      const res = await dispatch(
        GetRequest(api, token, "show")
      );

      setProperties(res?.data);
    } catch (error) {
      console.error("Dashboard loading error:", error);
    }
  };

  React.useEffect(() => {
    loadproperties();
  }, []);

  if (User_Data?.Employee?.contract == 0) {
    return (
      <Grid container spacing={3} mt={0.7}>
        <ContractComponent />
      </Grid>
    );
  }

  const formatAmount = (amount) =>
    Number(amount || 0).toLocaleString("en-US");

  const dashboardStats = [
    {
      title: "تش ملکیتونه",
      value: formatAmount(
        properties?.properties?.empty_properties
      ),
      subtitle: "هغه ملکیتونه چې کرایه‌داران نه لري",
      icon: <HomeWork />,
      color: "#64748b",
      bg: "#f1f5f9",
    },
    {
      title: "ډک ملکیتونه",
      value: formatAmount(
        properties?.properties?.full_properties
      ),
      subtitle: "هغه ملکیتونه چې کرایه‌داران لري",
      icon: <Apartment />,
      color: "#16a34a",
      bg: "#dcfce7",
    },
    {
      title: "د کرایې عواید",
      value: `${formatAmount(
        properties?.rent?.monthly_income
      )} افغانۍ`,
      subtitle: "په روانه میاشت کې راټولې شوې کرایې",
      icon: <AccountBalanceWallet />,
      color: "#2563eb",
      bg: "#dbeafe",
    },
    {
      title: "پاتې کرایه",
      value: `${formatAmount(
        properties?.rent?.remaining_amount
      )} افغانۍ`,
      subtitle: "د نه ورکړل شوو کرایو پاتې پیسې",
      icon: <PendingActions />,
      color: "#d97706",
      bg: "#fef3c7",
    },
    {
      title: "د بلونو عواید",
      value: `${formatAmount(
        properties?.bills?.monthly_income
      )} افغانۍ`,
      subtitle: "په روانه میاشت کې راټولې شوې پیسې",
      icon: <ReceiptLong />,
      color: "#0891b2",
      bg: "#cffafe",
    },
    {
      title: "پاتې بلونه",
      value: `${formatAmount(
        properties?.bills?.remaining_amount
      )} افغانۍ`,
      subtitle: "د بلونو پاتې پیسې",
      icon: <RequestQuote />,
      color: "#dc2626",
      bg: "#fee2e2",
    },
  ];

  const cash = properties?.cash || {};

  return (
    <Grid container spacing={2} mt={0.7}>

      {/* د ټولو نغدو پیسو کارت */}

      <Grid item xs={12}>
        <Card
          elevation={0}
          sx={{
            border: "1px solid #bbf7d0",
            borderRadius: "12px",
            background: "linear-gradient(135deg, #f0fdf4, #ffffff)",
          }}
        >
          <CardContent sx={{ p: 2.5 }}>
            <Box
              display="flex"
              alignItems="center"
              justifyContent="space-between"
              mb={2}
            >
              <Box>
                <Typography
                  variant="h6"
                  fontWeight={700}
                  color="#166534"
                >
                  د ټولو نغدو پیسو بیلانس
                </Typography>

                <Typography
                  variant="body2"
                  color="text.secondary"
                >
                  ستاسو اوسنۍ شته نغدې پیسې
                </Typography>
              </Box>

              <Avatar
                sx={{
                  bgcolor: "#dcfce7",
                  color: "#15803d",
                  width: 50,
                  height: 50,
                }}
              >
                <Payments />
              </Avatar>
            </Box>

            <Typography
              variant="h3"
              fontWeight={800}
              color="#166534"
              mb={2}
            >
              {formatAmount(cash.total_cash)} افغانۍ
            </Typography>

            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  mb={0.5}
                >
                  ټولې ترلاسه شوې پیسې
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                  color="#16a34a"
                >
                  + {formatAmount(cash.total_amount_in)} افغانۍ
                </Typography>
              </Grid>

              <Grid item xs={12} sm={6}>
                <Typography
                  variant="body2"
                  color="text.secondary"
                  mb={0.5}
                >
                  ټولې ورکړل شوې پیسې
                </Typography>

                <Typography
                  variant="h6"
                  fontWeight={700}
                  color="#dc2626"
                >
                  - {formatAmount(cash.total_amount_out)} افغانۍ
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* د ډشبورډ نور کارتونه */}

      {dashboardStats.map((item, index) => (
        <Grid item xs={12} sm={6} md={4} key={index}>
          <Card
            elevation={0}
            sx={{
              height: "100%",
              border: "1px solid #e5e7eb",
              borderRadius: "12px",
              backgroundColor: "#fff",
              transition: "all 0.25s ease",
              "&:hover": {
                transform: "translateY(-4px)",
                boxShadow: "0 5px 18px rgba(0,0,0,0.07)",
              },
            }}
          >
            <CardContent sx={{ p: 2.5 }}>
              <Box
                display="flex"
                justifyContent="space-between"
                alignItems="center"
                mb={2}
              >
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  color="#334155"
                >
                  {item.title}
                </Typography>

                <Avatar
                  sx={{
                    bgcolor: item.bg,
                    color: item.color,
                    width: 44,
                    height: 44,
                  }}
                >
                  {item.icon}
                </Avatar>
              </Box>

              <Typography
                variant="h4"
                fontWeight={700}
                color="#172554"
                mb={1}
              >
                {item.value}
              </Typography>

              <Typography
                variant="body2"
                color="text.secondary"
              >
                {item.subtitle}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}

    </Grid>
  );
}

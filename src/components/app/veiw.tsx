import React, { useState } from "react";
import {
  Avatar,
  Box,
  Grid,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { useTheme } from "@emotion/react";

// ------------------------------
// TYPES
// ------------------------------
interface StudentData {
  Picture?: string;
  RollNum: string;
  Name: string;
  Name_P?: string;
  Class: string;
  TellNo1: string;
  TellNo2?: string;
  MonthlyFee: string | number;
  Discount: string | number;
  OldAssasNo?: string | number;
  DOB?: string;
  AdmissionDate?: string;
  Address: string;
  Address_P?: string;
  Fees?: number | string;
  reduceamount?: number | string;
  Incoming?: number | string;
  Outgoing?: number | string;
}

interface Props {
  data: StudentData;
}

// ------------------------------
// COMPONENT
// ------------------------------
const AppStudentReportComponent: React.FC<Props> = ({ data }) => {
  const image = useSelector((state: any) => state.Api.imageServer);
  const url = useSelector((state: any) => state.Api);

  const dispatch = useDispatch();
  const userToken =
    JSON.parse(sessionStorage.getItem("User_Data") || "{}")?.token;

  const imageUrl =
    JSON.parse(sessionStorage.getItem("User_Data") || "{}")?.imageUrl || "";

  const [open, setOpen] = useState(false);
  const [modal, setModal] = useState(false);

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down("md"));

  const style = theme.palette?.Components?.teacherreoprt || {};

  const func = async (param: any) => {
    setOpen(true);
  };

  const handleClose = () => setOpen(false);
  const modalClose = () => setModal(false);

  return (
    <Grid container>
      <Grid item lg={12}>
        <Box p={3}>
          <Grid container>
            {/* IMAGE */}
            <Grid item lg={5} md={6} sm={12} xs={12}>
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                justifyContent="center"
                height="100%"
              >
                <Avatar
                  src={data.Picture ? `${imageUrl}${data.Picture}` : ""}
                  sx={style.image}
                />
              </Box>
            </Grid>

            {/* DETAILS */}
            <Grid item lg={6} md={6} sm={12} xs={12}>
              <Grid container spacing={1}>
                <Grid item xs={12}>
                  <Typography>
                    Roll Number: <b>{data.RollNum}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Name: <b>{data.Name} {data.Name_P}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Class: <b>{data.Class}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Phone Number: <b>{data.TellNo1}, {data.TellNo2}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Monthly Fee: <b>{data.MonthlyFee}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Discount: <b>{data.Discount}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Old Assas: <b>{data.OldAssasNo}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Date Of Birth: <b>{data.DOB}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Admission Date: <b>{data.AdmissionDate}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Address: <b>{data.Address}, {data.Address_P}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Fees: <b>{data.Fees}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Pending Amount: <b>{data.reduceamount}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    In: <b>{data.Incoming}</b>
                  </Typography>
                </Grid>

                <Grid item xs={12}>
                  <Typography>
                    Out: <b>{data.Outgoing}</b>
                  </Typography>
                </Grid>

              </Grid>
            </Grid>
          </Grid>
        </Box>
      </Grid>
    </Grid>
  );
};

export default AppStudentReportComponent;

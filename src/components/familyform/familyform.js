import React, { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Button,
  Stack,
} from "@mui/material";
import { useSelector } from "react-redux";
import PrintIcon from "@mui/icons-material/Print";
import { toAfghanSolarHijri } from "../../hooks/date/date";


const FamilyRegister = ({ data }) => {
  const Api = useSelector((state) => state.Api);
  const rows = Array.from(data || []);
  const [checker , setChecker ] = useState(false)

  const cellStyle = {
    border: "1px solid #000",
    padding: "6px",
    textAlign: "center",
    fontSize: "13px",
  };

  // 🖨 PRINT + DOWNLOAD (Save as PDF)
  const handlePrint = () => {
    const content = document.getElementById("family-register-print");
    const printWindow = window.open("", "_blank");

    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="UTF-8" />
          <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap" rel="stylesheet">

          <style>
            body {
              margin: 0;
              padding: 0;
              font-size: 12px;
              direction: rtl;
              font-family: 'Noto Sans Arabic','Noto Naskh Arabic',Arial,sans-serif;
            }

            @page {
              size: A4 landscape;
              margin: 10mm;
            }

            h2 {
              text-align: center;
              margin-bottom: 10px;
            }

            table {
              width: 100%;
              border-collapse: collapse;
            }

            th, td {
              border: 1px solid #000;
              padding: 4px;
              text-align: center;
              font-size: 11px;
              vertical-align: middle;
            }

            img {
              max-width: 70px;
              max-height: 70px;
            }
          </style>
        </head>

        <body>
          <h2>Family Information Register</h2>
          ${content.innerHTML}

          <script>
            window.onload = function () {
              window.print();
              setTimeout(() => window.close(), 800);
            };
          </script>
        </body>
      </html>
    `);

    printWindow.document.close();
  };

  return (
    <>
      {/* 🔘 ACTION BUTTON */}
      <Stack direction="row" spacing={2} mb={2}>
        <Button variant="contained" onClick={handlePrint}>
          {/* Print / Download PDF */}
            <PrintIcon />
        </Button>
      </Stack>

      {/* 🧾 PRINT AREA */}
      {
            <TableContainer
                component={Paper}
                sx={{ direction: "rtl", p: 2 , display:"none" }}
                id="family-register-print"
            >
                <Typography variant="h6" align="center" gutterBottom>
                Family Information Register
                </Typography>

                <Table size="small">
                <TableHead>
                    <TableRow sx={{ backgroundColor: "#f2f2f2" }}>
                    <TableCell sx={cellStyle}><b>نوم</b></TableCell>
                    <TableCell sx={cellStyle}><b>د پلار نوم</b></TableCell>
                    <TableCell sx={cellStyle}><b>د نيکه نوم</b></TableCell>
                    <TableCell sx={cellStyle}><b>جنسيت</b></TableCell>
                    <TableCell sx={cellStyle}><b>مدنی حالت</b></TableCell>
                    <TableCell sx={cellStyle}><b>اړیکه</b></TableCell>
                    <TableCell sx={cellStyle}><b>تذکره شمیره</b></TableCell>
                    <TableCell sx={cellStyle}><b>د زیږون کال</b></TableCell>
                    <TableCell sx={cellStyle}><b>د زیږون ځای</b></TableCell>
                    <TableCell sx={cellStyle}><b>تحصیل</b></TableCell>
                    <TableCell sx={cellStyle}><b>دنده</b></TableCell>
                    <TableCell sx={cellStyle}><b>دنده ځای</b></TableCell>
                    <TableCell sx={cellStyle}><b>تنظیم</b></TableCell>
                    <TableCell sx={cellStyle}><b>تماس</b></TableCell>
                    <TableCell sx={cellStyle}><b>مشکوکیت</b></TableCell>
                    <TableCell sx={cellStyle}><b>عکس</b></TableCell>
                    <TableCell sx={cellStyle}><b>نښان انګشت</b></TableCell>
                    </TableRow>
                </TableHead>

                <TableBody>
                    {rows.map((row, index) => (
                    <TableRow key={index}>
                        <TableCell sx={cellStyle}>{row.name}</TableCell>
                        <TableCell sx={cellStyle}>{row.father}</TableCell>
                        <TableCell sx={cellStyle}>{row.grandfather}</TableCell>
                        <TableCell sx={cellStyle}>{row.gender}</TableCell>
                        <TableCell sx={cellStyle}>{row.civilStatus}</TableCell>
                        <TableCell sx={cellStyle}>{row.relation}</TableCell>
                        <TableCell sx={cellStyle}>{row.tazkira_number}</TableCell>
                        <TableCell sx={cellStyle}>{toAfghanSolarHijri(row.dateOfBirth)}</TableCell>
                        <TableCell sx={cellStyle}>{row.dateOfPlace}</TableCell>
                        <TableCell sx={cellStyle}>{row.Education}</TableCell>
                        <TableCell sx={cellStyle}>{row.job}</TableCell>
                        <TableCell sx={cellStyle}>{row.jobPlace}</TableCell>
                        <TableCell sx={cellStyle}>{row.status}</TableCell>
                        <TableCell sx={cellStyle}>{row.contact_number}</TableCell>
                        <TableCell sx={cellStyle}>{row.Mashkokiyat}</TableCell>
                        <TableCell sx={cellStyle}>
                        {row.image && (
                            <Box
                            component="img"
                            src={Api.imagesServer + row.image}
                            alt="photo"
                            width={50}
                            sx={{ cursor: "pointer", borderRadius: 1 }}
                            
                            />
                        )}
                        </TableCell>
                        <TableCell sx={cellStyle}></TableCell>
                    </TableRow>
                    ))}
                </TableBody>
                </Table>
            </TableContainer>
        
      }
    </>
  );
};

export default FamilyRegister;

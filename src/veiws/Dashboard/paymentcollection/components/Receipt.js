import * as React from "react";
import {
  Box,
  Paper,
  Typography,
  Grid,
  Table,
  TableBody,
  TableRow,
  TableCell,
  Divider,
} from "@mui/material";
import AfghanDate from "../../../../components/Date/afghanDate";

const Receipt = ({ getaggree, financialDetails, details, data , text , paymentType }) => {
  console.log(getaggree, data , details , financialDetails , paymentType)



  const getdata = financialDetails?.rent_records?.filter((item)=>{
    if(item.id <= data?.id){
      return item
    } 
  }).reduce((acc, item) =>  (item.pay_in != 0 ? acc - item.pay_in : acc + item.pay_out ), 0);
  
  const billAmount = financialDetails?.property_bill_records?.filter((item)=>{
    if(item.id <= data?.id){
      return item
    } 
  }).reduce((acc, item) =>  (item.pay_in != 0 ? acc - item.pay_in : acc + item.pay_out ), 0);

  
  const currentUnits = financialDetails?.property_bill_records?.filter((item)=>{
    if(item.id <= data?.id){
      return item
    } 
  }).
  find((item)=>{
   if(item.pay_out > 0){
    return item
   } 
  })
  ;
  
  let checker = 0;

  const oldUnits = financialDetails?.property_bill_records?.filter((item)=>{
    if(item.id <= data?.id){
      return item
    } 
  }).
  find((item)=>{
    if(item.pay_out > 0){
     console.log(item)
    //  c/hecker++
     if(checker == 1){
      checker = 0
    return item
    }
    else{
      checker++
    }
   } 
  })
  ;
  console.log(getdata)


  // const currentAmountBill = financialDetails?.property_bill_records[data]?.pay_in
  // console.log(currentAmountBill , financialDetails?.property_bill_records , data)
    // Function to calculate months difference
  const getMonthsDifference = (start, end) => {
    const startDate = new Date(start);
    const endDate = new Date(end);

    return (
      (endDate.getFullYear() - startDate.getFullYear()) * 12 +
      (endDate.getMonth() - startDate.getMonth()) +
      (endDate.getDate() >= startDate.getDate() ? 0 : -1)
    );
  };

  const months = getMonthsDifference(data.start_date, data.end_date);


  return (
    <Box
      sx={{
        minHeight: "500px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexDirection: "column"
        // bgcolor: "#f5f5f5",

      }}
    >
      {/* <br />
      <Typography variant="h4">
        {text}
      </Typography>
      <br /> */}

      <Paper
        elevation={2}
        sx={{
          width: 700,
          height: 515,
          p: 2,
          border: "1px solid #f0f0f0",
          fontSize: 12,

        }}
      >
        {/* Title */}
        <Typography
          variant="h6"
          align="center"
          sx={{ fontWeight: 600, mb: 2 }}
        >
          {/* عزيزي پلازا کندهار */}
            النور پټرول پمپ  
        </Typography>

        {/* Header */}
        <Grid container spacing={2} mb={2}>
          <Grid item xs={12}>
             <Typography variant="h6" textAlign="right">
              {text}
            </Typography>
          </Grid>
          <Grid item xs={6} textAlign="right">
            <Typography variant="body2">مسلسل نمبر</Typography>
            <Box sx={{ borderStyle: "dotted", width: "75%", marginTop: "-19px",border: "none",textAlign: "center", borderBottom: "1px dotted", }}>
              {
                // getaggree?.agreement?.agreement_srn
                data.id
              }
            </Box>
          </Grid>
          <Grid item xs={6} sx={{ textAlign: "right" }}>
            <Typography variant="body2">د رسید تاریخ : 
              {/* {
                data.date_time + " " 
              } */}
              <AfghanDate date={data.date_time} />
            </Typography>
            {/* <Typography variant="body2">د کرایه شروع تاریخ :
              {
                data.start_date + " " 
              }
            </Typography> */}
            {/* <Typography variant="body2">د کرایه ختم تاریخ :
              {
              data.end_date + " " 
              }
              </Typography> */}
          </Grid>

        </Grid>

        {/* Table */}
        <Table size="small"
          sx={{
            direction: "rtl",
            mb: 3,
            borderCollapse: "collapse",
            "& td, & th": {
              border: "1px solid #000",
              textAlign: "right",
              padding: "8px",
            },
          }}
        >
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>نوم</TableCell>
              <TableCell colSpan={9}>
                {
                paymentType != "bill" ? 
                  <>
                    {
                      details?.[0]?.P_name                  
                    }
                    &nbsp;
                    ولد
                    &nbsp;
                    (
                    {
                      financialDetails?.tenant_P_fname
    
                    }
                    )
                  </>
                  :
                 <>
                  {
                    data.tenant_name
                  }
                  &nbsp;
                  ولد
                  &nbsp;
                  (
                  {
                    data?.tenant_fname
  
                  }
                  )
                
                 </>
                }
              </TableCell>
            </TableRow>
           
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>
                {
                  getaggree?.property_type == "HOUSE" ?
                    <>
                      د کور
                    </>
                    :
                    <>
                     دوکان&nbsp;
                    </>


                }

                شمیره </TableCell>
              <TableCell colSpan={9} >

                {
                  financialDetails?.property_code
                }
              </TableCell>
            </TableRow>
            {/* <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>منزل</TableCell>
              <TableCell colSpan={9} >
                {
                  getaggree?.agreement?.floors

                }

              </TableCell>
            </TableRow> */}
            <TableRow>
              {
                paymentType == "bill" ? 
                <>
                <TableCell sx={{ fontWeight: "bold" }}> اوسنی یونټ  </TableCell>
                <TableCell sx={{ fontWeight: "bold" }}> 
                  {
                    currentUnits?.current_units
                  }  
                </TableCell>
                </>
                :
                <TableCell sx={{ fontWeight: "bold" }}>میاشتی کرایه  </TableCell>
              }
              {
                paymentType == "rent" ? 
              <TableCell colSpan={9} sx={{ textAlign: "right !important", }}>
                  {financialDetails?.rent_amount}
              </TableCell>
                :
                null
              }
              {
                paymentType == "bill" ? 
                <>
                  <TableCell>
                      پخوانی یونټ
                    
                  </TableCell>
                  <TableCell colSpan={5} sx={{ fontWeight: "bold" }}> 
                  {
                    oldUnits?.current_units
                  }  
                </TableCell>
                </>
              :
              null
              }
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>جمله مبلغ</TableCell>
              {
                paymentType == "bill"?
                
                <TableCell>{billAmount + data?.pay_in}</TableCell>
                :
                <TableCell>{getdata + data?.pay_in}</TableCell>

              }
              <TableCell colSpan={8} >
                {/* {
                  data?.month
                } */}
                <AfghanDate date={data?.date_time} type="month" />
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>رسیدګی </TableCell>
              <TableCell colSpan={11} sx={{ textAlign: "right !important", }}>
                {
                  // getaggree?.rent_history?.[data]?.pay_in 
                  data.pay_in
                }
              </TableCell>
            </TableRow>
            <TableRow>
              <TableCell sx={{ fontWeight: "bold" }}>
                {
                  paymentType == "rent"
                  ?
                  getdata < 0 ?
                  "اضافه"
                  :
                  getdata > 0 ?
                  "پاته"
                  :
                  getdata == 0 ?
                   "مبلغ"
                  :
                  null
                  :
                  
                  billAmount < 0 ?
                  "اضافه"
                  :
                  billAmount > 0 ?
                  "پاته"
                  :
                  billAmount == 0 ?
                   "مبلغ"
                  :
                  null

                }
                {/* پاتې مبلغ  */}
                
                
                </TableCell>
              <TableCell colSpan={3} sx={{ textAlign: "right !important", }}>

                {paymentType == "bill"?
                  
                billAmount < 0 ?
                 Math.abs(billAmount)
                 :
                 billAmount > 0 ?
                    Math.abs(billAmount) + "-"
                 :
                 billAmount == 0 ?
                  0
                 :
                 null
                :
                
                 getdata < 0 ?
                 Math.abs(getdata)
                 :
                 getdata > 0 ?
                    Math.abs(getdata) + "-"
                 :
                 getdata == 0 ?
                  0
                 :
                 null
                
              }
              </TableCell>
              <TableCell colSpan={8} align="center" sx={{ textAlign: "right !important", }}>
                النور پټرول پمپ دفتر
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>

        {/* Signatures */}
        <Grid container spacing={4} textAlign="right">
          <Grid item xs={6}>
            <Typography variant="body2">د کرایه نشین لاسلیک</Typography>
            <Divider sx={{ borderStyle: "dotted", borderWidth: 2, width: "67%", marginTop: "-6px", }} />
          </Grid>
          <Grid item xs={6}>
            <Typography variant="body2">د کرایه نشین لاسلیک</Typography>
            <Divider sx={{ borderStyle: "dotted", borderWidth: 2, width: "67%", marginTop: "-6px", }} />
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
}

export default Receipt;

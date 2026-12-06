import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { GetRequest } from "../../../../redux/actions/GetRequest";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  Box,
  Typography,
} from "@mui/material";
import AfghanDate from "../../../../components/Date/afghanDate";

const PropertyTable = ({ url, userToken, triggerReload }) => {
  const dispatch = useDispatch();
  const api = useSelector((state) => state.Api);

  const [propertyData, setPropertyData] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const loadProperties = async () => {
    const response = await dispatch(GetRequest(url, userToken, ""));
    if (response?.data) setPropertyData(response.data);
  };

  useEffect(() => {
    loadProperties();
  }, []);

  useEffect(() => {
    loadProperties();
  }, [triggerReload]);

  const handleChangePage = (event, newPage) => setPage(newPage);
  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  if (!propertyData || propertyData.length === 0) return <p>No properties found</p>;

  const headers = [
    "srn",
    "Tazkira & pictures", // combined column
    "Name",
    "Address",
    "Register Date",
    "Details",
  ];

  return (
    <Paper>
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {headers.map((header) => (
                <TableCell key={header} sx={{ fontWeight: "bold" }}>
                  {header}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {propertyData
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, idx) => (
                <TableRow key={idx} hover>
                  <TableCell>{row.srn || "-"}</TableCell>

                  {/* Combined Tazkira & Pictures Column */}
                  <TableCell>
                    <Box display="flex" flexDirection="column" gap={1}>
                      {/* Tazkira Number */}
                      {/* <Typography variant="body2">
                        <strong>Tazkira:</strong> {row?.tazkira || "-"}
                      </Typography> */}

                      {/* Tazkira Front */}
                      <Box display="flex" alignItems="center">
                        <Typography variant="body2" mr={1}>
                          <strong>Front:</strong>
                        </Typography>
                        {row?.tazkira_front ? (
                          <Box
                            component="a"
                            href={`${api.imagesServer}${row?.tazkira_front}`}
                              width={20}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Box
                              component="img"
                              src={`${api.imagesServer}${row?.tazkira_front}`}
                              alt="front"
                              width={20}
                              sx={{ cursor: "pointer", borderRadius: 1 }}
                            />
                          </Box>
                        ) : (
                          <Typography variant="body2">-</Typography>
                        )}
                      </Box>

                      {/* Tazkira Back */}
                      <Box display="flex" alignItems="center">
                        <Typography variant="body2" mr={1}>
                          <strong>Back:</strong>
                        </Typography>
                        {row?.tazkira_back ? (
                          <Box
                            component="a"
                            href={`${api.imagesServer}${row?.tazkira_back}`}
                            target="_blank"
                              width={20}
                            rel="noopener noreferrer"
                          >
                            <Box
                              component="img"
                              src={`${api.imagesServer}${row?.tazkira_back}`}
                              alt="back"
                              width={20}
                              sx={{ cursor: "pointer", borderRadius: 1 }}
                            />
                          </Box>
                        ) : (
                          <Typography variant="body2">-</Typography>
                        )}
                      </Box>

                      {/* Pictures */}
                      <Box display="flex" alignItems="center" flexWrap="wrap">
                        <Typography variant="body2" mr={1}>
                          <strong>Pictures:</strong>
                        </Typography>
                        {row?.pictures
                          ? row?.pictures.split(",").map((pic, i) => (
                              <Box
                                key={i}
                                component="a"
                                href={`${api.imagesServer}${pic}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                mr={1}
                                width={20}
                                mb={1}
                              >
                                <Box
                                  component="img"
                                  src={`${api.imagesServer}${pic}`}
                                  alt={`pic${i}`}
                                  width={20}
                                  sx={{ cursor: "pointer", borderRadius: 1 }}
                                />
                              </Box>
                            ))
                          : <Typography variant="body2">-</Typography>}
                      </Box>
                    </Box>
                  </TableCell>

                  <TableCell>
                        <strong>Tazkira:</strong> {row?.tazkira || "-"}
                        <br/>

                    {row?.name || "-"}
                    <br/>
                  {row?.Pashto_Name || "-"}
                    <br/>
                  
                  {row?.phone || "-"}
                    <br/>
                  {row?.age || "-"}

                  </TableCell>
                  <TableCell>{row?.address || "-"}</TableCell>
                  <TableCell>
                    {row?.registration_date
                      ? 
                      <AfghanDate date={row.registration_date} />
                      : '-'}

                  </TableCell>
                  <TableCell>{row?.details || "-"}</TableCell>

                </TableRow>
              ))}
          </TableBody>
        </Table>
      </TableContainer>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={propertyData.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
};

export default PropertyTable;

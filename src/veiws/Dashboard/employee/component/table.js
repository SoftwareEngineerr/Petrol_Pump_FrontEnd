import React, { useState, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
} from '@mui/material';
import { useTheme } from '@emotion/react';
import { useDispatch } from 'react-redux';
import { GetRequest } from '../../../../redux/actions/GetRequest';
// import { GetRequest } from '../../redux/actions/GetRequest'; // adjust path if needed

export default function FormTable({ url, userToken, triggerReload }) {
  const theme = useTheme();
  const headerStyle = theme.palette.primary.light;

  const dispatch = useDispatch();

  const [propertydata, setPropertydata] = useState([]);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const loadProperties = async () => {
    const response = await dispatch(GetRequest(url, userToken, ""));
    if (response?.data) {
      setPropertydata(response.data);
    }
  };

  // Initial load
  useEffect(() => {
    loadProperties();
  }, []);

  // Reload when triggerReload changes
  useEffect(() => {
    if (triggerReload) {
      loadProperties();
    }
  }, [triggerReload]);

  if (!propertydata || propertydata.length === 0) {
    return <p>No data found</p>;
  }

  const headers = Object.keys(propertydata[0]);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <Paper>
      <TableContainer>
        <Table sx={{ minWidth: 650 }} aria-label="main table">

          {/* Table Header */}
          <TableHead>
            <TableRow sx={{ background: headerStyle }}>
              {/* {headers.map((key) => (
                <TableCell key={key} sx={{ fontWeight: 700 }}>
                  {key.toUpperCase()}
                </TableCell>
              ))} */}
                <TableCell sx={{ fontWeight: 700 }}>Name </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Father Name </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Tazkira </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Salary </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Address </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Reference </TableCell>
                <TableCell sx={{ fontWeight: 700 }}>Family Contact </TableCell>
            </TableRow>
          </TableHead>

          {/* Table Body */}
          <TableBody>
            {propertydata
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow key={index} hover>
                  {/* {headers.map((key) => (
                    <TableCell key={key}>
                      {row[key] ?? '-'}
                    </TableCell>
                  ))} */}
                <TableCell>{row.name}</TableCell>
                <TableCell>{row.fname}</TableCell>
                <TableCell>{row.tazkira}</TableCell>
                <TableCell>{row.salary}</TableCell>
                <TableCell>{row.address}</TableCell>
                <TableCell>{row.reference}</TableCell>
                <TableCell>{row.family_contact}</TableCell>
                </TableRow>
              ))}
          </TableBody>

        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={propertydata.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}

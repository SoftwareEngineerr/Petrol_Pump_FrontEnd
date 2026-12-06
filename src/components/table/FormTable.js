import React, { useState } from 'react';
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

export default function FormTable({ data }) {
  const theme = useTheme();
  const headerStyle = theme.palette.primary.light;

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  if (!data || data.length === 0) {
    return <p>No data found</p>;
  }

  const headers = Object.keys(data[0]);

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

          {/* 🔵 Table Header */}
          <TableHead>
            <TableRow sx={{ background: headerStyle }}>
              {headers.map((key) => (
                <TableCell key={key} sx={{ fontWeight: 700 }}>
                  {key.toUpperCase()}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>

          {/* 🔵 Table Body */}
          <TableBody>
            {data
              .slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)
              .map((row, index) => (
                <TableRow key={index} hover>
                  {headers.map((key) => (
                    <TableCell key={key}>{row[key]}</TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>

        </Table>
      </TableContainer>

      {/* 🔵 Pagination */}
      <TablePagination
        rowsPerPageOptions={[5, 10, 25, 50]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </Paper>
  );
}

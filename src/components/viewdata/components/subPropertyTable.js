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

export default function SubPropertyTable({ data }) {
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

    const columns = [
        { key: 'prop_id', label: 'Property ID' },
        { key: 'sub_address', label: 'Address' },
        { key: 'P_name', label: 'Owner Name' },
        //   { key: 'owner_phone', label: 'Phone Number' },
        { key: 'category', label: 'Category' },
        // { key: 'details', label: 'Details' },
        { key: 'sub_details', label: 'Details' },
    ];


    return (
        <Paper>
            <TableContainer>
                <Table sx={{ minWidth: 650 }} aria-label="main table">

                    {/* 🔵 Table Header */}
                    <TableHead>
                        <TableRow sx={{ background: headerStyle }}>
                            {columns.map((col) => (
                                <TableCell key={col.key} sx={{ fontWeight: 700 }}>
                                    {col.label}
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
                                    {columns.map((col) => (
                                        <TableCell key={col.key}>
                                            {col.key === 'category' ? (
                                                row.category == 1 ? 'Home' : 'Shop'
                                            ) : col.key === 'sub_address' ? (
                                                <>
                                                    <div>{row.sub_address ?? '-'}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                                        {row.main_address ?? ''}
                                                    </div>
                                                    <div style={{ fontSize: '0.85rem', color: '#666', direction: 'rtl' }}>
                                                        {row.room ?? ''} اطاقه , 
                                                        {row.kitchen ?? ''} اشپزخانه , 
                                                        {row.washroom ?? ''} تشناب , 
                                                    </div>
                                                </>
                                            ) : col.key === 'P_name' ? (
                                                <>
                                                    <div>{row.P_name ?? '-'}</div>
                                                    <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                                        {row.owner_phone ?? ''}
                                                    </div>
                                                </>
                                            ) :
                                             col.key === 'sub_details' ? (
                                                <>
                                                    <div style={{ fontSize: '0.85rem', color: '#666' }}>
                                                        {row.sub_details ?? ''}
                                                    </div>
                                                </>
                                            ) :
                                             (
                                                row[col.key] ?? '-'
                                            )}
                                        </TableCell>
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

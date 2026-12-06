import React, { useState, useMemo } from 'react';
import {
  Table, TableBody, TableCell, TableContainer, TableHead, TableRow,
  Paper, TableSortLabel, TablePagination
} from '@mui/material';
import { motion } from 'framer-motion';
import OrderRow from './OrderRow';

const OrderTable = ({ orders, onStatusChange }) => {
  const [expandedRow, setExpandedRow] = useState(null);
  const [sortConfig, setSortConfig] = useState({ key: 'track_number', direction: 'asc' });
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const toggleExpand = (trackNumber) => {
    setExpandedRow(prev => (prev === trackNumber ? null : trackNumber));
  };

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const safeOrders = Array.isArray(orders) ? orders : [];

  const sortedOrders = useMemo(() => {
    const sortableOrders = [...safeOrders];
    if (sortConfig.key) {
      sortableOrders.sort((a, b) => {
        const aValue = a[sortConfig.key];
        const bValue = b[sortConfig.key];

        if (aValue == null) return 1;
        if (bValue == null) return -1;

        // Special case for Order Date (MM/DD/YYYY)
        if (sortConfig.key === 'order_date') {
          const [monthA, dayA, yearA] = aValue.split('/').map(Number);
          const [monthB, dayB, yearB] = bValue.split('/').map(Number);
          const dateA = new Date(yearA, monthA - 1, dayA);
          const dateB = new Date(yearB, monthB - 1, dayB);
          return sortConfig.direction === 'asc' ? dateA - dateB : dateB - dateA;
        }

        // Numeric sort
        const aNumber = Number(aValue);
        const bNumber = Number(bValue);
        if (!isNaN(aNumber) && !isNaN(bNumber)) {
          return sortConfig.direction === 'asc' ? aNumber - bNumber : bNumber - aNumber;
        }

        // String sort
        return sortConfig.direction === 'asc'
          ? String(aValue).localeCompare(String(bValue))
          : String(bValue).localeCompare(String(aValue));
      });
    }
    return sortableOrders;
  }, [safeOrders, sortConfig]);

  // Slice for pagination
  const paginatedOrders = useMemo(() => {
    const start = page * rowsPerPage;
    return sortedOrders.slice(start, start + rowsPerPage);
  }, [sortedOrders, page, rowsPerPage]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <TableContainer component={Paper} elevation={0} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        <Table>
          <TableHead sx={{ backgroundColor: '#fafafa' }}>
            <TableRow>
              <TableCell />
              <TableCell>#</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'track_number'}
                  direction={sortConfig.key === 'track_number' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('track_number')}
                >
                  Track Number
                </TableSortLabel>
              </TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'receiver_name'}
                  direction={sortConfig.key === 'receiver_name' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('receiver_name')}
                >
                  Receiver Name
                </TableSortLabel>
              </TableCell>
              <TableCell>Origin</TableCell>
              <TableCell>Fees</TableCell>
              <TableCell>
                <TableSortLabel
                  active={sortConfig.key === 'order_date'}
                  direction={sortConfig.key === 'order_date' ? sortConfig.direction : 'asc'}
                  onClick={() => handleSort('order_date')}
                >
                  Order Date
                </TableSortLabel>
              </TableCell>
              <TableCell>Customer Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedOrders.length === 0 ? (
              <TableRow>
                <TableCell colSpan={8} align="center">No orders available.</TableCell>
              </TableRow>
            ) : (
              paginatedOrders.map((order, index) => (
                <OrderRow
                  key={order.track_number != null ? `${order.track_number}-${index}` : index}
                  order={order}
                  index={index}
                  expandedRow={expandedRow}
                  toggleExpand={toggleExpand}
                  onStatusChange={onStatusChange}
                />
              ))
            )}
          </TableBody>
        </Table>
        <TablePagination
          component="div"
          count={sortedOrders.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
          rowsPerPageOptions={[10, 25, 50]}
        />
      </TableContainer>
    </motion.div>
  );
};

export default OrderTable;

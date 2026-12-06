import React from 'react';
import {
  TableRow, TableCell, FormControl, Select, MenuItem, Collapse, Box
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import OrderDetails from './OrderDetails';

const OrderRow = ({ order, index, expandedRow, toggleExpand, onStatusChange }) => {
  return (
    <>
      <TableRow
        hover
        onClick={() => toggleExpand(order.track_number)}
        sx={{ cursor: 'pointer', '&:hover': { backgroundColor: '#f9f9f9' }, transition: 'background 0.2s' }}
      >
        <TableCell>
          {expandedRow === order.track_number ? <KeyboardArrowUpIcon /> : <KeyboardArrowDownIcon />}
        </TableCell>
        <TableCell>{index + 1}</TableCell>
        <TableCell>{order.track_number}</TableCell>
        <TableCell>{order.receiver_name}</TableCell>
        <TableCell>{order.origin}</TableCell>
        <TableCell>{order.total_fees} AFN</TableCell>
        <TableCell>{new Date(order.delivery_date).toLocaleDateString()}</TableCell>
        <TableCell>
          <FormControl size="small" fullWidth>
            <Select
              value={order.customer_status || 0}
              onChange={(e) => onStatusChange(order, 'customer_status', e.target.value)}
            >
              <MenuItem value={0}>Pending</MenuItem>
              <MenuItem value={1}>On the Way</MenuItem>
              <MenuItem value={2}>Delivered</MenuItem>
            </Select>
          </FormControl>
        </TableCell>
      </TableRow>

      <TableRow>
        <TableCell colSpan={12} sx={{ p: 0, borderBottom: expandedRow === order.track_number ? '1px solid #eee' : 'none' }}>
          <Collapse in={expandedRow === order.track_number} timeout={400} unmountOnExit>
            <Box sx={{ p: 3 }}>
              <OrderDetails order={order} onStatusChange={onStatusChange} />
            </Box>
          </Collapse>
        </TableCell>
      </TableRow>
    </>
  );
};

export default OrderRow;

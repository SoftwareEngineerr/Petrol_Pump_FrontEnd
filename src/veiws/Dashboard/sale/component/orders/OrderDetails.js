import React from 'react';
import { Box, Paper, Typography, Chip, FormControl, Select, MenuItem } from '@mui/material';

const OrderDetails = ({ order, onStatusChange }) => {
  const getStatusColor = (status, type) => {
    if (type === 'company') {
      return status === 2 ? 'error' : status === 1 ? 'warning' : 'default';
    }
    if (type === 'customer') {
      return status === 2 ? 'success' : status === 1 ? 'info' : 'default';
    }
    return 'default';
  };

  const StatusBox = ({ label, status, type, imageUrl }) => (
    <Paper sx={{ p: 2, borderRadius: 2, backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }} elevation={0}>
      <Typography variant="subtitle2" color="text.secondary">{label}</Typography>
      <Chip label={status?.text || 'Pending'} color={getStatusColor(status?.value, type)} size="small" sx={{ fontWeight: 600 }} />
      <Box mt={1}>
        <FormControl size="small" fullWidth>
          <Select
            value={status?.value || 0}
            onChange={(e) => onStatusChange(order, type === 'company' ? 'company_status' : 'customer_status', e.target.value)}
          >
            {type === 'company' ? (
              <>
                <MenuItem value={0}>Pending</MenuItem>
                <MenuItem value={1}>Damage</MenuItem>
                <MenuItem value={2}>Not Received</MenuItem>
              </>
            ) : (
              <>
                <MenuItem value={0}>Pending</MenuItem>
                <MenuItem value={1}>On the Way</MenuItem>
                <MenuItem value={2}>Delivered</MenuItem>
              </>
            )}
          </Select>
        </FormControl>

        <Box mt={2} sx={{ border: '1px dashed #ccc', borderRadius: 2, p: 1.5, textAlign: 'center', background: '#fafafa' }}>
          {imageUrl ? (
            <img src={imageUrl} alt={label} style={{ width: '100%', height: 150, objectFit: 'cover', borderRadius: 8 }} />
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic' }}>No image</Typography>
          )}
        </Box>
      </Box>
    </Paper>
  );

  return (
    <Box display="grid" gridTemplateColumns={{ xs: '1fr', sm: '1fr 1fr' }} gap={2}>
      <Paper sx={{ p: 2, borderRadius: 2, backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Typography variant="subtitle2" color="text.secondary">Receiver</Typography>
        <Typography fontWeight={500}>{order.receiver_name}</Typography>
        <Typography variant="body2" color="text.secondary">{order.receiver_phone}</Typography>
      </Paper>

      <Paper sx={{ p: 2, borderRadius: 2, backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Typography variant="subtitle2" color="text.secondary">Receiver Address</Typography>
        <Typography fontWeight={500}>{order.receiver_address}</Typography>
      </Paper>

      <Paper sx={{ p: 2, borderRadius: 2, backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Typography variant="subtitle2" color="text.secondary">Description</Typography>
        <Typography fontWeight={500}>{order.description || '-'}</Typography>
      </Paper>

      <Paper sx={{ p: 2, borderRadius: 2, backgroundColor: '#fff', boxShadow: '0 2px 8px rgba(0,0,0,0.04)' }}>
        <Typography variant="subtitle2" color="text.secondary">Parcel Details</Typography>
        <Typography fontWeight={500}>{order.parcel_weight} kg</Typography>
        <Typography variant="body2" color="text.secondary">{order.parcel_destination_branch}</Typography>
      </Paper>

      <StatusBox label="Company Status" status={{ value: order.company_status, text: order.company_status_text }} type="company" imageUrl={order.company_image_url} />
      <StatusBox label="Customer Status" status={{ value: order.customer_status, text: order.customer_status_text }} type="customer" imageUrl={order.customer_image_url} />
    </Box>
  );
};

export default OrderDetails;

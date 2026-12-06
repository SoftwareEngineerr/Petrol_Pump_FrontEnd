import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  CircularProgress,
  Chip,
  Divider,
  IconButton,
} from '@mui/material';
import { motion } from 'framer-motion';
import { useDispatch, useSelector } from 'react-redux';
import RefreshIcon from '@mui/icons-material/Refresh';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PageContainer from '../../../../components/Container/pageContainer';
import { GetRequest } from '../../../../redux/actions/GetRequest';

const IncomingOrders = () => {
  const url = useSelector((state) => state.Api);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const userToken = JSON.parse(sessionStorage.getItem('User_Data'))?.token || undefined;

  // ✅ Fetch orders function
  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await dispatch(GetRequest(url.GetIncomingOrder, userToken, 'SHOW_CLASSES'));

      // Some APIs wrap the data — adjust here depending on backend format
      if (res?.success && Array.isArray(res.data)) {
        setOrders(res.data);
      } else if (Array.isArray(res)) {
        setOrders(res);
      } else if (res?.data) {
        setOrders(res.data);
      } else {
        setOrders([]);
      }
    } catch (error) {
      console.error('❌ Error fetching data:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [url]);

  return (
    <PageContainer title="Incoming Parcels" description="Orders sent from other branches">
      <Box sx={{ p: 3 }}>
        <Paper
          elevation={5}
          sx={{
            p: 3,
            borderRadius: '20px',
            background: '#fff',
            boxShadow: '0 8px 30px rgba(0,0,0,0.05)',
          }}
        >
          {/* Header */}
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            mb={2}
          >
            <Typography
              variant="h5"
              fontWeight="bold"
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                color: '#333',
              }}
            >
              <LocalShippingIcon color="primary" /> Incoming Orders
            </Typography>

            <IconButton
              onClick={fetchOrders}
              color="primary"
              sx={{
                background: '#f5f5f5',
                '&:hover': { background: '#e0e0e0' },
              }}
            >
              <RefreshIcon />
            </IconButton>
          </Box>

          <Divider sx={{ mb: 3 }} />

          {/* Content */}
          {loading ? (
            <Box
              display="flex"
              justifyContent="center"
              alignItems="center"
              height="250px"
            >
              <CircularProgress />
            </Box>
          ) : orders.length === 0 ? (
            <Typography align="center" color="text.secondary">
              No orders received from other branches yet.
            </Typography>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <TableContainer
                component={Paper}
                elevation={0}
                sx={{
                  borderRadius: 3,
                  overflow: 'hidden',
                }}
              >
                <Table>
                  <TableHead sx={{ backgroundColor: '#fafafa' }}>
                    <TableRow>
                      <TableCell>#</TableCell>
                      <TableCell>Track Number</TableCell>
                      <TableCell>Origin Branch</TableCell>
                      <TableCell>Receiver Name</TableCell>
                      <TableCell>Receiver Phone</TableCell>
                      <TableCell>Fees</TableCell>
                      <TableCell>Delivery Date</TableCell>
                      <TableCell>Status</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {orders.map((order, index) => (
                      <TableRow
                        key={order.track_number || index}
                        hover
                        sx={{
                          '&:hover': { backgroundColor: '#f9f9f9' },
                          transition: 'background 0.2s ease-in-out',
                        }}
                      >
                        <TableCell>{index + 1}</TableCell>
                        <TableCell>{order.track_number}</TableCell>
                        <TableCell>
                          {order.origin_branch_name || order.origin}
                        </TableCell>
                        <TableCell>{order.receiver_name}</TableCell>
                        <TableCell>{order.receiver_phone}</TableCell>
                        <TableCell>{order.total_fees} AFN</TableCell>
                        <TableCell>
                          {new Date(order.delivery_date).toLocaleDateString()}
                        </TableCell>
                        <TableCell>
                          <Chip
                            label={
                              order.status === 0
                                ? 'Pending'
                                : order.status === 1
                                ? 'In Transit'
                                : 'Delivered'
                            }
                            color={
                              order.status === 0
                                ? 'warning'
                                : order.status === 1
                                ? 'info'
                                : 'success'
                            }
                            variant="filled"
                            size="small"
                            sx={{ fontWeight: 600 }}
                          />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </motion.div>
          )}
        </Paper>
      </Box>
    </PageContainer>
  );
};

export default IncomingOrders;

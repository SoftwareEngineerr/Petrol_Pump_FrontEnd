import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Tooltip
} from '@mui/material';
import { Home, Storefront } from '@mui/icons-material';

const AnimatedSubPropertiesWithMainProperty = ({ subProperties, selectedSubProp, handleSubPropClick }) => {
  const [lights, setLights] = useState({});

  // Initialize lights for each sub-property
  useEffect(() => {
    const initialLights = {};
    subProperties.forEach(sub => {
      if (Math.random() > 0.5) {
        initialLights[sub.srn] = true;
      }
    });
    setLights(initialLights);
  }, [subProperties]);

  const toggleLight = (srn) => {
    setLights(prev => ({
      ...prev,
      [srn]: !prev[srn]
    }));
  };

  if (!subProperties || subProperties.length === 0) return null;

  
  const home = subProperties.filter((home)=> home.category == 1)
  const shop = subProperties.filter((shop)=> shop.category == 0)
  // console.log("Home", Home , "Shop" , shop)

  return (
    <Box sx={{ textAlign: 'center', padding: 4, fontFamily: 'Arial', maxWidth: '900px', margin: '0 auto' }}>
      <Paper
        sx={{
          padding: 4,
          backgroundColor: '#34495e',
          color: 'white',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
        }}
      >
        <Typography variant="h5" mb={2}>
          {/* Sub-Properties */}
           ملکیتونه
          </Typography>

        <Grid container spacing={2} justifyContent="center">

           <Grid item>
            <Tooltip
              title={
                <Box>
                  {/* <div><strong>{sub.prop_name}</strong></div>
                  <div>Status: {sub.status ? '✅ Active' : '❌ Inactive'}</div>
                  <div>Balance: {balance.toLocaleString()}</div>
                  <div>Agreements: {sub.agreements.length}</div> */}
                </Box>
              }
            >
              <Box
                onClick={() => handleSubPropClick("all")}
                sx={{
                  width: 120,
                  height: 100,
                  // backgroundColor: selectedSubProp?.srn === sub.srn ? '#2c3e50' : '#27ae60',
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer',
                  // boxShadow: lights[sub.srn] ? '0 0 15px #f1c40f' : 'none',
                  // border: lights[sub.srn] ? '2px solid #f1c40f' : '2px solid transparent',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'scale(1.1)' }
                }}
              >
                <Home 
                  sx={{ fontSize: 36, mb: 1 }} 
                  onClick={(e) => { e.stopPropagation(); toggleLight("All"); }} 
                />
                <Typography variant="body1">All</Typography>
                <Typography
                  variant="caption"
                  // color={balance >= 0 ? 'success.main' : 'error.main'}
                >
                  {/* Balance: {balance.toLocaleString()} */}
                </Typography>
              </Box>
            </Tooltip>
          </Grid>


        {home.map(sub => {
        const balance = sub.agreements?.reduce((acc, ag) => acc + (ag.balance || 0), 0) || 0;
        const isHome = sub.category === 1; // 1 = Home, 0 = Shop

        // Determine box color based on agreements/bookings
        const bgColor = sub.agreements?.length > 0 ? 'red' :
                        sub.bookings?.length > 0 ? 'green' :
                        'green'; // default

        const statusText = sub.agreements?.length > 0 ? 'Reserved' :
                          sub.bookings?.length > 0 ? 'Booked' :
                          'Active';

        return (
          <Grid item key={sub.srn}>
            <Tooltip
              title={
                <Box>
                  <div><strong>{sub.prop_id}</strong></div>
                  <div>Status: {statusText === 'Active' ? '✅ Active' : '❌ Inactive'}</div>
                </Box>
              }
            >
              <Box
                onClick={() => handleSubPropClick(sub)}
                sx={{
                  width: 120,
                  height: 100,
                  backgroundColor: bgColor,
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: sub.bookings?.length > 0 ? '0 0 15px #f1c40f' : '',
                  border: sub.bookings?.length > 0 ? '2px solid #f1c40f' : '2px solid transparent',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'scale(1.1)' },
                  position: 'relative'
                }}
              >
                {/* Icon based on category */}
                {isHome ? (
                  <Home sx={{ fontSize: 36, mb: 1 }} />
                ) : (
                  <Storefront sx={{ fontSize: 36, mb: 1 }} /> // shop icon
                )}
                
                <Typography variant="body1">{sub.prop_id}</Typography>
                <Typography
                  variant="caption"
                  color={balance >= 0 ? 'success.main' : 'error.main'}
                >
                  {statusText}
                </Typography>

                {/* Optional subtle animation for shop */}
                {!isHome && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      borderRadius: 2,
                      background: 'rgba(255,255,255,0.1)',
                      animation: 'pulse 1.5s infinite',
                    }}
                  />
                )}
              </Box>
            </Tooltip>
          </Grid>
        );
      })}

        </Grid>
        <Grid container mt={2} spacing={2} justifyContent="center">

        {shop.map(sub => {
        const balance = sub.agreements?.reduce((acc, ag) => acc + (ag.balance || 0), 0) || 0;
        const isHome = sub.category === 1; // 1 = Home, 0 = Shop

        // Determine box color based on agreements/bookings
        const bgColor = sub.agreements?.length > 0 ? 'red' :
                        sub.bookings?.length > 0 ? 'green' :
                        'green'; // default

        const statusText = sub.agreements?.length > 0 ? 'Reserved' :
                          sub.bookings?.length > 0 ? 'Booked' :
                          'Active';

        return (
          <Grid item key={sub.srn}>
            <Tooltip
              title={
                <Box>
                  <div><strong>{sub.prop_id}</strong></div>
                  <div>Status: {statusText === 'Active' ? '✅ Active' : '❌ Inactive'}</div>
                </Box>
              }
            >
              <Box
                onClick={() => handleSubPropClick(sub)}
                sx={{
                  width: 120,
                  height: 100,
                  backgroundColor: bgColor,
                  borderRadius: 2,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                  cursor: 'pointer',
                  boxShadow: sub.bookings?.length > 0 ? '0 0 15px #f1c40f' : '',
                  border: sub.bookings?.length > 0 ? '2px solid #f1c40f' : '2px solid transparent',
                  transition: 'all 0.3s ease',
                  '&:hover': { transform: 'scale(1.1)' },
                  position: 'relative'
                }}
              >
                {/* Icon based on category */}
                {isHome ? (
                  <Home sx={{ fontSize: 36, mb: 1 }} />
                ) : (
                  <Storefront sx={{ fontSize: 36, mb: 1 }} /> // shop icon
                )}
                
                <Typography variant="body1">{sub.prop_id}</Typography>
                <Typography
                  variant="caption"
                  color={balance >= 0 ? 'success.main' : 'error.main'}
                >
                  {statusText}
                </Typography>

                {/* Optional subtle animation for shop */}
                {!isHome && (
                  <Box
                    sx={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      borderRadius: 2,
                      background: 'rgba(255,255,255,0.1)',
                      animation: 'pulse 1.5s infinite',
                    }}
                  />
                )}
              </Box>
            </Tooltip>
          </Grid>
        );
      })}

        </Grid>

        {/* Stats */}
       <Box sx={{
                 marginTop: 4,
                 display: 'flex',
                 justifyContent: 'space-around',
                 backgroundColor: 'rgba(255,255,255,0.1)',
                 padding: 2,
                 borderRadius: '10px'
               }}>
                 {/* BOOKED */}
                 <Box sx={{ textAlign: 'center' }}>
                   <Typography variant="h6" sx={{ color: '#e67e22' }}>
                     {
                       subProperties.filter(
                         s => s.bookings && s.bookings.length > 0
                       ).length
                     }
                   </Typography>
                   <Typography variant="h6">
                    بکنګ سوی
                   </Typography>
                 </Box>
       
                 {/* RESERVED */}
                 <Box sx={{ textAlign: 'center' }}>
                   <Typography variant="h6" sx={{ color: '#c0392b' }}>
                     {
                       subProperties.filter(
                         s => s.agreements && s.agreements.length > 0
                       ).length
                     }
                   </Typography>
                   <Typography variant="h6">
                     قرارداد سوي
                      </Typography>
                 </Box>
       
                 {/* AVAILABLE */}
                 <Box sx={{ textAlign: 'center' }}>
                   <Typography variant="h6" sx={{ color: '#27ae60' }}>
                     {
                       subProperties.filter(
                         s =>
                           (!s.bookings || s.bookings.length === 0) &&
                           (!s.agreements || s.agreements.length === 0)
                       ).length
                     }
                   </Typography>
                   <Typography variant="h6">
                        خالی ملکیت 
                     </Typography>
                 </Box>
               </Box>
      </Paper>

      <style>
        {`
          @keyframes flicker {
            0%, 100% { opacity: 1; }
            50% { opacity: 0.5; }
          }
        `}
      </style>
    </Box>
  );
};

export default AnimatedSubPropertiesWithMainProperty;

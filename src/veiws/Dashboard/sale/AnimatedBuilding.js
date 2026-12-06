import React, { useState, useEffect } from 'react';
import { 
  Box, 
  Paper, 
  Typography, 
  Grid,
  Tooltip
} from '@mui/material';
import { 
  Home, 
  Store, 
  Wifi,
  AcUnit,
  Tv
} from '@mui/icons-material';
import { keyframes, styled } from '@mui/material/styles';

const AnimatedBuilding = () => {
  const [flats, setFlats] = useState([]);
  const [shops, setShops] = useState([]);
  const [lights, setLights] = useState({});

  useEffect(() => {
    const initialFlats = Array.from({ length: 16 }, (_, index) => ({
      id: index + 1,
      number: `${index + 1}01`,
      occupied: Math.random() > 0.3,
      features: [
        Math.random() > 0.5 && 'wifi',
        Math.random() > 0.5 && 'ac',
        Math.random() > 0.5 && 'tv'
      ].filter(Boolean)
    }));

    const initialShops = Array.from({ length: 12 }, (_, index) => ({
      id: index + 1,
      name: `Shop ${index + 1}`,
      type: ['Cafe', '', '', '', '', ''][index % 6],
      occupied: Math.random() > 0.2
    }));

    setFlats(initialFlats);
    setShops(initialShops);

    const initialLights = {};
    initialFlats.forEach(flat => {
      if (flat.occupied && Math.random() > 0.5) {
        initialLights[flat.id] = true;
      }
    });
    setLights(initialLights);
  }, []);

  const toggleLight = (flatId) => {
    setLights(prev => ({
      ...prev,
      [flatId]: !prev[flatId]
    }));
  };

  const FlatUnit = ({ flat }) => (
    <Box
      sx={{
        width: '69px',
        height: '50px',
        backgroundColor: flat.occupied ? '#27ae60' : '#e74c3c',
        borderRadius: '5px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        cursor: flat.occupied ? 'pointer' : 'default',
        transition: 'all 0.3s ease',
        position: 'relative',
        '&:hover': {
          transform: flat.occupied ? 'scale(1.1)' : 'none',
        },
        boxShadow: lights[flat.id] ? '0 0 15px #f1c40f' : 'none',
        border: lights[flat.id] ? '2px solid #f1c40f' : '2px solid transparent'
      }}
      onClick={() => flat.occupied && toggleLight(flat.id)}
    >
      <Home />
      {lights[flat.id] && (
        <Box
          sx={{
            position: 'absolute',
            top: '5px',
            right: '5px',
            width: '8px',
            height: '8px',
            backgroundColor: '#f1c40f',
            borderRadius: '50%',
            animation: 'flicker 2s infinite'
          }}
        />
      )}
    </Box>
  );

  const ShopUnit = ({ shop }) => (
    <Box
      sx={{
        width: '40px',
        height: '40px',
        backgroundColor: shop.occupied ? '#3498db' : '#8e44ad',
        borderRadius: '5px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        flexDirection: 'column',
        padding: '2px',
        '&:hover': {
          transform: 'scale(1.1)',
        }
      }}
    >
      <Store sx={{ fontSize: 18 }} />
      <Typography sx={{ fontSize: '9px', lineHeight: '10px', textAlign: 'center' }}>
        {shop.type}
      </Typography>
    </Box>
  );

  return (
    <Box sx={{ textAlign: 'center', padding: 4, fontFamily: 'Arial', maxWidth: '800px', margin: '0 auto' }}>


      <Paper 
        sx={{ 
          padding: 4, 
          margin: '0 auto', 
          backgroundColor: '#34495e',
          color: 'white',
          borderRadius: '15px',
          boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
        }}
      >
        {/* Flats Section - 8 flats in one row */}
        <Box sx={{ marginBottom: 6 }}>
          {/* <Typography variant="h5" gutterBottom sx={{ marginBottom: 3 }}>
            🏠 Residential Flats (8 Units)
          </Typography> */}
          <Grid container spacing={2} justifyContent="center">
            {flats.slice(0, 8).map(flat => (
              <Grid item key={flat.id}>
                <Tooltip title={
                  <Box>
                    <div><strong>Flat {flat.number}</strong></div>
                    <div>Status: {flat.occupied ? '✅ Occupied' : '❌ Vacant'}</div>
                    <div>Features: {flat.features.length > 0 ? flat.features.join(', ') : 'None'}</div>
                    <div>Light: {lights[flat.id] ? '🟡 ON' : '⚫ OFF'}</div>
                  </Box>
                }>
                  <span>
                    <FlatUnit flat={flat} />
                  </span>
                </Tooltip>
              </Grid>
            ))}
          </Grid>
          <br/> 
          <Grid container spacing={2} justifyContent="center">
            {flats.slice(8, 16).map(flat => (
              <Grid item key={flat.id}>
                <Tooltip title={
                  <Box>
                    <div><strong>Flat {flat.number}</strong></div>
                    <div>Status: {flat.occupied ? '✅ Occupied' : '❌ Vacant'}</div>
                    <div>Features: {flat.features.length > 0 ? flat.features.join(', ') : 'None'}</div>
                    <div>Light: {lights[flat.id] ? '🟡 ON' : '⚫ OFF'}</div>
                  </Box>
                }>
                  <span>
                    <FlatUnit flat={flat} />
                  </span>
                </Tooltip>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* Shops Section - 12 shops in multiple rows */}
        <Box sx={{ marginBottom: 2 }}>
          {/* <Typography variant="h5" gutterBottom sx={{ marginBottom: 3 }}>
            🏪 Commercial Shops (12 Units)
          </Typography> */}
          {/* First row of shops - 6 shops */}
          <Grid container spacing={2} justifyContent="center" sx={{ marginBottom: 2 }}>
            {shops.map(shop => (
              <Grid item key={shop.id}>
                <Tooltip title={
                  <Box>
                    <div><strong>{shop.name}</strong></div>
                    <div>Type: {shop.type}</div>
                    <div>Status: {shop.occupied ? '✅ Open' : '❌ Closed'}</div>
                  </Box>
                }>
                  <span>
                    <ShopUnit shop={shop} />
                  </span>
                </Tooltip>
              </Grid>
            ))}
          </Grid> 
        </Box>

        {/* Statistics */}
        <Box sx={{ 
          marginTop: 4, 
          display: 'flex', 
          justifyContent: 'space-around',
          backgroundColor: 'rgba(255,255,255,0.1)',
          padding: 2,
          borderRadius: '10px'
        }}>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ color: '#27ae60' }}>
              {flats.filter(f => f.occupied).length}/8
            </Typography>
            <Typography variant="body2">Flats Occupied</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ color: '#3498db' }}>
              {shops.filter(s => s.occupied).length}/12
            </Typography>
            <Typography variant="body2">Shops Open</Typography>
          </Box>
          <Box sx={{ textAlign: 'center' }}>
            <Typography variant="h6" sx={{ color: '#f1c40f' }}>
              {Object.values(lights).filter(Boolean).length}
            </Typography>
            <Typography variant="body2">Lights On</Typography>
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

export default AnimatedBuilding;
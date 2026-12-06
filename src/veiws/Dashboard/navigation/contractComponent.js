import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Checkbox,
  FormControlLabel,
  Button,
  Divider,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { PostRequest } from '../../../redux/actions/PostRequest';

const ContractComponent = ({ onAgree }) => {
  const [agreed, setAgreed] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const User_Data = JSON.parse(sessionStorage.getItem("User_Data"));
  const dispatch = useDispatch()
  const url = useSelector((state)=>state.Api)


  const handleAgreeChange = (event) => {
    setAgreed(event.target.checked);
  };

  const handleProceed = async() => {
    const Token = User_Data?.token;
    const res = await dispatch(PostRequest(url.UpdateContract ,  Token, {contract : 1}))
    console.log(res)
    if(res == "Success"){
        User_Data.Employee.contract = 1;
        sessionStorage.setItem("User_Data", JSON.stringify(User_Data))
        window.location.reload(true);
    }
    // if (agreed && onAgree) {
    //   onAgree(); // callback when user agrees
    // }

  };

  const handleOpenDialog = () => {
    setOpenDialog(true);
  };
  
  const handleCloseDialog = () => {
    setOpenDialog(false);
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        bgcolor: '#f4f6f8',
        p: 2,
      }}
    >
      <Paper
        elevation={6}
        sx={{ width: '100%', p: 4, borderRadius: 3 }}
      >
        <Typography variant="h5" gutterBottom>
          Terms & Conditions
        </Typography>
        <Divider sx={{ mb: 2 }} />

        <Typography variant="body1" sx={{ mb: 2, maxHeight: 300, overflowY: 'auto' }}>
          {/* Sample contract text */}
          Welcome to our software. By using this software, you agree to comply with our
          terms and conditions, including proper usage, privacy compliance, and
          restrictions on redistribution. You also acknowledge that all data entered
          and generated is your responsibility. Please read all terms carefully.
        </Typography>

        <FormControlLabel
          control={<Checkbox checked={agreed} onChange={handleAgreeChange} />}
          label="I have read and agree to the terms and conditions"
        />

        <Box sx={{ mt: 3, display: 'flex', justifyContent: 'space-between' }}>
          <Button variant="outlined" onClick={handleOpenDialog}>
            View Full Contract
          </Button>

          <Button
            variant="contained"
            color="primary"
            disabled={!agreed}
            onClick={handleProceed}
          >
            Proceed
          </Button>
        </Box>

        {/* Full contract dialog */}
        <Dialog open={openDialog} onClose={handleCloseDialog} maxWidth="md" fullWidth>
          <DialogTitle>
            Full Terms & Conditions
            <IconButton
              aria-label="close"
              onClick={handleCloseDialog}
              sx={{ position: 'absolute', right: 8, top: 8 }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent dividers>
            <Typography variant="body2" sx={{ whiteSpace: 'pre-line' }}>
              {/* Insert full contract text here */}
              Welcome to our software. By using this software, you agree to comply with our
              terms and conditions, including proper usage, privacy compliance, and
              restrictions on redistribution. You also acknowledge that all data entered
              and generated is your responsibility. Please read all terms carefully.
            </Typography>
          </DialogContent>
        </Dialog>
      </Paper>
    </Box>
  );
};

export default ContractComponent;   
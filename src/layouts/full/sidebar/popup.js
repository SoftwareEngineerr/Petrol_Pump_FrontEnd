import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  Modal,
  Box,
  Paper,
  Grid,
  Button,
  Typography,
  Divider,
} from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { motion } from "framer-motion";
import { PostRequest } from "../../../redux/actions/PostRequest";
import CustomForm from "../../../components/form/form";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 2,
  width: "90%",
  maxWidth: 700,
  p: 3,
};

const UpdateUsername = ({ open, onClose, onSuccess, getdata }) => {
  const dispatch = useDispatch();
  const url = useSelector((state) => state.Api);

  const userToken = JSON.parse(sessionStorage.getItem("User_Data"))?.token;

  // =========================
  // FORM SCHEMA
  // =========================
  const [data] = useState({
    inputs: [
      {
        data: "Phone*",
        type: "text",
        name: "phone",
        feildtype: "input",
        required: true,
        lg: 6,
        md: 6,
        sm: 12,
        xs: 12,
        lang: "en",
      },
      {
        data: "Password*",
        type: "password",
        name: "password",
        feildtype: "input",
        required: true,
        lg: 6,
        md: 6,
        sm: 12,
        xs: 12,
        lang: "en",
      },
    ],
  });

  // =========================
  // FORM VALUES (SINGLE SOURCE OF TRUTH)
  // =========================
  const [inputValues, setInputValues] = useState({
    phone: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  // =========================
  // PREFILL DATA WHEN MODAL OPENS
  // =========================
  useEffect(() => {
    if (getdata && open) {
      setInputValues({
        phone: getdata.phone || "",
        password: getdata.password || "",
      });
    }
  }, [getdata, open]);

  // =========================
  // INPUT HANDLER
  // =========================
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputValues((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // SUBMIT HANDLER
  // =========================
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      ...inputValues,
      srn: getdata?.srn,
    };

    try {
      const res = await dispatch(
        PostRequest(url.UpdateEmployee, userToken, payload)
      );

      if (res) {
        onSuccess?.(res);
        onClose();
        window.dispatchEvent(new Event("refreshOrders"));
      }
    } catch (error) {
      console.error("Update failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <Paper elevation={2} sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            Update Branch Details
          </Typography>

          <Divider sx={{ mb: 2 }} />

          <motion.form
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            onSubmit={handleSubmit}
          >
            <Grid container spacing={2}>
              <CustomForm
                data={data.inputs}
                inputValues={inputValues}
                handleInputChange={handleInputChange}
              />

              <Grid item xs={12}>
                <Button
                  fullWidth
                  variant="contained"
                  type="submit"
                  disabled={loading}
                >
                  {loading ? "Updating..." : "Update Branch Details"}
                </Button>
              </Grid>
            </Grid>
          </motion.form>
        </Paper>
      </Box>
    </Modal>
  );
};

UpdateUsername.propTypes = {
  open: PropTypes.bool.isRequired,
  onClose: PropTypes.func.isRequired,
  onSuccess: PropTypes.func,
  getdata: PropTypes.object.isRequired,
};

export default UpdateUsername;

import React, { memo } from "react";
import { Button } from "@mui/material";
import { Link } from "react-router-dom";

const CustomBtnComponent = ({
  type = "submit",
  link,
  style,
  title,
  click,
  data,
  disable,
}) => {
  return (
    <Button
      color="primary"
      variant="contained"
      size="large"
      fullWidth
      type={type}
      component={link ? Link : "button"}
      to={link}
      sx={{
        fontFamily: "Poppins, sans-serif",
        textTransform: "none",
        fontSize: "1rem",
        padding: "10px 24px",
        borderRadius: "12px",
        width: "100%",
        background: "linear-gradient(135deg, #ffa800 0%, #fcc14e 100%)",
        boxShadow: "0px 5px 20px rgb(255 168 0 / 56%)",
        ...style,
      }}
      title={title}
      onClick={click}
      disabled={disable}
    >
      {data}
    </Button>
  );
};

// Performance optimized with memo
export const CustomBtn = memo(CustomBtnComponent);

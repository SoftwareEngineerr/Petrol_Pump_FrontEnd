import React from "react";
import { Typography } from "@mui/material";

const OldDuesField = ({ value }) => {
  const amount = Number(value);

  const color =
    amount > 0
      ? "success.main"
      : amount < 0
        ? "error.main"
        : "text.primary";

  return (
    <Typography fontWeight={700} color={color}>
      {amount > 0 ? "+" : ""}
      {value}
    </Typography>
  );
};

export default OldDuesField;
import React from "react";

import {
  Box,
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  TextField,
  Typography,
} from "@mui/material";

import { CustomBtn } from "../../../../components/button/button";
import OldDuesField from "./OldDuesField";
import AfghanDate from "../../../../components/Date/afghanDate";

const AnnouncementTable = ({
  properties,
  current,
  paymentType,
  formData,
  onChange,
  onSubmit,
  formatDate,
}) => {
  return (
    <Box sx={{ overflowX: "auto" }}>
      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Property Name</TableCell>
            <TableCell>Tenant Name</TableCell>
            <TableCell>Old Dues</TableCell>
            <TableCell>Last Announcement Date</TableCell>

            {current.inputs.map((field) => (
              <TableCell key={field.key}>
                {field.label}
              </TableCell>
            ))}

            <TableCell>Action</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {properties?.length > 0 ? (properties.map((property) => {
            const rowData =
              formData[paymentType]?.[property.id] || {};

            return (
              <TableRow key={property.id}>
                <TableCell>
                  {property.property_name}
                </TableCell>

                <TableCell>
                  {property.tenant_name}
                </TableCell>

                <TableCell>
                  <OldDuesField
                    value={property?.total_balance}
                    />
                </TableCell>

                <TableCell>
                  {
                    property?.bill_date_time
                  }
                  {/* <AfghanDate date={property.bill_date_time} /> */}
                </TableCell>

                {current.inputs.map((field) => (
                  <TableCell key={field.key}>
                    <Box sx={{ minWidth: 150 }}>
                      <TextField
                        size="small"
                        type="number"
                        label={field.label}
                        value={rowData[field.key] ?? ""}
                        onChange={(e) =>
                          onChange(
                            property.id,
                            field.key,
                            e.target.value
                          )
                        }
                        inputProps={{ min: 0 }}
                        fullWidth
                      />

                      {paymentType === "bill" &&
                        field.key === "currentUnits" && (
                          <Typography
                            component="p"
                            variant="caption"
                            color="text.secondary"
                            sx={{ mt: 0.7, ml: 0.5 }}
                          >
                            Old Units: {property.oldUnits}
                          </Typography>
                        )}

                      {paymentType === "bill" &&
                        field.key === "amount" && (
                          <Typography
                            component="p"
                            variant="caption"
                            color="text.secondary"
                            sx={{ mt: 0.7, ml: 0.5 }}
                          >
                            Old Amount: {property?.bill_amount}
                          </Typography>
                        )}
                    </Box>
                  </TableCell>
                ))}

                <TableCell>
                  <CustomBtn
                    click={() => onSubmit(property)}
                    data="submit"
                  />
                </TableCell>
              </TableRow>
            );
          })
        )
        : null
      }
        </TableBody>
      </Table>
    </Box>
  );
};

export default AnnouncementTable;
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { CategoryOutlined } from "@mui/icons-material";
import { useTheme } from '@emotion/react';
import styled from '@emotion/styled';

export const CustomSelect = (props) => {
  const [selectvalue, setSelectvalue] = React.useState(props.defaultValue);
  const theme = useTheme().palette

  const handleChange = (event) => {
    setSelectvalue(event.target.value);
    // console.log([event.target.value , props.name])
    props.GetSelectedValue([event.target.value, props.name]);
  };


  // 👇 Styled Select (same idea as your TextField)
  const StyledSelect = styled(Select)(({ theme }) => ({
    width: "100%",
    paddingLeft: "50px",
    position: "relative",
                  
  
    "& .MuiSelect-select": {
      padding: "17px 16px",
      fontSize: "0.95rem",
      fontWeight: 500,
      backgroundColor: theme.palette.background.paper,
      borderRadius: 6,
    },
  
    "& .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.divider,
      transition: "all 0.25s ease",
    },
  
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: theme.palette.primary.light,
    },
  
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderWidth: 2,
      borderColor: theme.palette.primary.main,
    },
  
    "&.Mui-focused": {
      boxShadow: `0 0 0 4px ${theme.palette.primary.main}15`,
    },
  
    "&.Mui-disabled": {
      backgroundColor: theme.palette.action.hover,
    },
  }));
  return (
    <Box
      sx={props.style || {}}
    >

      <Box sx={{
        background: theme.secondary.light,
        width: "40px",
        height: "40px",
        marginLeft: "10px",
        borderRadius: "7px",
        position: "absolute",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        marginTop: "10px",
      }}>
        <CategoryOutlined style={{
          color: theme.primary.main,
          fontSize: "20px",
          height: "27px"
        }} />
      </Box>
      <FormControl fullWidth>
        <InputLabel id="demo-simple-select-label">{props.name}</InputLabel>


        <StyledSelect
          value={selectvalue}
          onChange={handleChange}
          required={props.required == true ? true : false}
          displayEmpty
          fullWidth
        >
          <MenuItem value="">{props.label}</MenuItem>
          {
            props.items && (
              props.items.map((item, ind) =>
                <MenuItem key={ind} value={item}>{item}</MenuItem>
              )
            )
          }
        </StyledSelect>
      </FormControl>
    </Box>
  );
}


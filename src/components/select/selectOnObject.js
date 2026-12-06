import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import { CategoryOutlined, HouseOutlined, SupervisedUserCircleOutlined, VerifiedUserOutlined } from "@mui/icons-material";
import { useTheme } from '@emotion/react';
import styled from '@emotion/styled';
import { useDispatch, useSelector } from 'react-redux';
import { GetRequest } from '../../redux/actions/GetRequest';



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


export const TenantcustomSelect = (props) => {
const [selectvalue, setSelectvalue] = React.useState(props.defaultValue);
const theme = useTheme().palette;




const handleChange = (event) => {
  setSelectvalue(event.target.value);
  // console.log([event.target.value , props.name])
  props.GetSelectedValue([event.target.value, props.name]);
};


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
        <HouseOutlined style={{
          color: theme.primary.main,
          fontSize: "20px",
          height: "27px"
        }} />
      </Box>
      <FormControl fullWidth>
        {
          selectvalue ?
          <InputLabel id="demo-simple-select-label">{props.name}</InputLabel>
          :
          null
        }


        <StyledSelect
          value={selectvalue}
          onChange={handleChange}
          required={props.required == true ? true : false}
          displayEmpty
          fullWidth
        >
          <MenuItem value="" disabled>{props.label}</MenuItem>
          {
            props.items && (
              props.items.map((item, ind) =>
                 <MenuItem key={item.id} value={item.id}>
                    {item.property_name}
                    {" — "}
                    {item.status == "Inactive" ? "Occupied" : "Empty"}
                  </MenuItem>
              )
            )
          }
        </StyledSelect>
      </FormControl>
    </Box>
  );
}
export const RegisterTenant = (props) => {
const [selectvalue, setSelectvalue] = React.useState(props.defaultValue);
const theme = useTheme().palette
const [tenants  , setTenants] = React.useState()


  const dispatch = useDispatch();
  const api = useSelector((state) => state.Api.Gettenant);
  const token = JSON.parse(sessionStorage.getItem("User_Data"))?.token || undefined;


    
  const loadproperties = async()=>{
    const res = await dispatch(GetRequest(api, token, "show"))
    console.log(res.data)
    setTenants(res.data)
  }

  React.useEffect(() => {
    loadproperties()
  },[])




const handleChange = (event) => {
  setSelectvalue(event.target.value);
  // console.log([event.target.value , props.name])
  props.GetSelectedValue([event.target.value, props.name]);
};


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
        <VerifiedUserOutlined style={{
          color: theme.primary.main,
          fontSize: "20px",
          height: "27px"
        }} />
      </Box>
      <FormControl fullWidth>
        {
          selectvalue ?
          <InputLabel id="demo-simple-select-label">{props.name}</InputLabel>
          :
          null
        }


        <StyledSelect
          value={selectvalue}
          onChange={handleChange}
          required={props.required == true ? true : false}
          displayEmpty
          fullWidth
        >
          
            <MenuItem value="" disabled>
              Select a tenant
            </MenuItem>
          {
            tenants?.length > 0 ? (
              tenants.map((item, ind) =>
                <MenuItem key={item.srn} value={item.srn}>
                  {item.Pashto_Name} — ID: {item.srn}
                </MenuItem>
              )
            )
            :
            null
          }
        </StyledSelect>
      </FormControl>
    </Box>
  );
}
export const TenantWithProperty  = (props) => {
const [selectvalue, setSelectvalue] = React.useState(props.defaultValue);
const theme = useTheme().palette
const [tenants  , setTenants] = React.useState()


  const dispatch = useDispatch();
  const api = useSelector((state) => state.Api.ShowPropertyWithTenants);
  const token = JSON.parse(sessionStorage.getItem("User_Data"))?.token || undefined;


    
  const loadproperties = async()=>{
    const res = await dispatch(GetRequest(api, token, "show"))
    console.log(res.data)
    setTenants(res.data)
    props.newloaddetails(res.data)
  }

  React.useEffect(() => {
    loadproperties()
  },[])




const handleChange = (event) => {
  setSelectvalue(event.target.value);
  // console.log([event.target.value , props.name])
  props.GetSelectedValue([event.target.value, props.name]);
  console.log(event.target.value)
};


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
        <VerifiedUserOutlined style={{
          color: theme.primary.main,
          fontSize: "20px",
          height: "27px"
        }} />
      </Box>
      <FormControl fullWidth>
          <InputLabel sx={{
            marginLeft: "50px"
          }} id="demo-simple-select-label">{props.name}</InputLabel>


        <StyledSelect
          value={selectvalue}
          onChange={handleChange}
          required={props.required == true ? true : false}
          displayEmpty
          fullWidth
        >
          
            <MenuItem value="" disabled>
              Select a tenant
            </MenuItem>
          {
            tenants?.length >= 0 ? (
              tenants.map((item, ind) =>
                <MenuItem key={item.property_id} value={item.property_id}>
                  Property {item.property_id} — {item.property_name}, {item.P_name} — ID: {item.tenant_id}
                </MenuItem>
              )
            )
            :
            null
          }
        </StyledSelect>
      </FormControl>
    </Box>
  );
}

export const CustomSelectWithIcon = (props) => {
const [selectvalue, setSelectvalue] = React.useState(props.defaultValue);
const theme = useTheme().palette
const [tenants  , setTenants] = React.useState()

let getvlaue = props?.value

React.useEffect(()=>{
setSelectvalue(0)
console.log(props?.value)
// alert
},[props?.value])

const myfunc = () =>{
  setSelectvalue(0);

}



const handleChange = (event) => {
  myfunc()
  // console.log([event.target.value , props.name])
  props.GetSelectedValue([event.target.value, props.name]);
};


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
        <VerifiedUserOutlined style={{
          color: theme.primary.main,
          fontSize: "20px",
          height: "27px"
        }} />
      </Box>
      <FormControl fullWidth>
        {/* {
          selectvalue ?
          <InputLabel id="demo-simple-select-label">{props.name}</InputLabel>
          :
          null
        } */}
          <InputLabel sx={{
            marginLeft: "50px"
          }} id="demo-simple-select-label">{props.name}</InputLabel>



        <StyledSelect
          value={selectvalue}
          onChange={handleChange}
          required={props.required == true ? true : false}
          displayEmpty
          fullWidth
        >
          
            <MenuItem value="" disabled>
              Select a {props.category}
            </MenuItem>
          {
            props.items?.length > 0 ? (
              props.items.map((item, ind) =>
                <MenuItem key={item.value} value={item.value}>  
                  {item.name} 
                </MenuItem>
              )
            )
            :
            null
          }
        </StyledSelect>
      </FormControl>
    </Box>
  );
}


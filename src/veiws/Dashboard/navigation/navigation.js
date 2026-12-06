import * as React from "react";
import { Grid, Box, ListItemIcon } from "@mui/material";
import { useNavigate } from "react-router";
import {
  AddCard,
  Api,
  AppRegistration,
  Assessment,
  InstallMobile,
  DirectionsTransit,
  DataSaverOn,
  StickyNote2Rounded,
  FlightClassOutlined,
} from "@mui/icons-material";
import "./navigations.scss";
import { RouteHeader } from "../../../constant/routeAndHeader";
import ContractComponent from "./contractComponent";

export default function NavigationButons() {
  const navigate = useNavigate();
  const User_Data = JSON.parse(sessionStorage.getItem("User_Data"));
  const roles = User_Data?.Roles || {};

  const handleClick = (path) => {
    navigate(path);
  };
  
  if(User_Data.Employee.contract == 0){
    return (
      <Grid container spacing={3} mt={0.7}>
       <ContractComponent />
      </Grid>
    );
  }
  else{
    return (
      <Grid container spacing={3} mt={0.7}>
        {/* {RouteHeader()?.router?.Menu.map((btn) => { */}
        {RouteHeader()?.router?.Menu
        ?.filter(btn => !btn.navlabel && btn.item != undefined && btn.href != "/Private/Home")
        .map((btn) => {
  
          const Icon = btn?.icon;
  
          return (
            <>
            
               <Grid item xs={12} sm={6} lg={4}> {/* Make each inner Grid an item */}
                  <Box className="animated-button" sx={{background: btn.background}} onClick={()=>handleClick(btn.path)}>
                  <span className='opa'>{btn.title}</span>
                    <ListItemIcon
                            sx={{
                              minWidth: '30px',
                              p: '0px',
                              color: 'inherit',
                            }}
                          >
                          {btn?.icon && <btn.icon sx={{ fontSize: '4rem', color: 'white', transition: 'transform 0.6s ease' }} />}
                          {/* {btn?.icon} */}
                      </ListItemIcon>
                      {/* <Assessment sx={{ fontSize: '4rem', color: 'white', transition: 'transform 0.6s ease' }} /> */}
                      <span className='pashtoName'> 
                        {btn?.title}
                      </span>
                  </Box>
            `   </Grid>
            </>
          );
        })}
      </Grid>
    );
  }
}
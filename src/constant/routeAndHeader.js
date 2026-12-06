
import { Navigate } from "react-router";
import { uniqueId } from "lodash";
import { Typography } from "@mui/material";

import {
  Dashboard,
  Campaign,
  PersonAddAlt1,
  Payments,
  AssignmentInd,
} from "@mui/icons-material";

import NavigationButons from "../veiws/Dashboard/navigation/navigation";
import Announcement from "../veiws/Dashboard/Announcement/index";
import PaymentCollection from "../veiws/Dashboard/paymentcollection/index";

import TanantRegister from "../veiws/Dashboard/tanantRegister/TanantRegister";
import TenantAssignment from "../veiws/Dashboard/assignnewtenant/index";
import Login from "../veiws/Website/authentication/Login/login";
import Branch from "../veiws/Website/Branch/Branch";

import "./routeAndHeader.css";

export const RouteHeader = () => {
  const menuItems = [
    {
      item: true,
      background: "#D5E8D4",
      navlabel: true,
      subheader: (
        <div className="mainMenuMain">
          <Typography variant="span">
            Property
          </Typography>

          <Typography
            variant="span"
            sx={{ fontSize: "14px", marginLeft: "6px" }}
          >
            جایداد
          </Typography>
        </div>
      ),
      title: "",
      icon: "",
      href: "",
      path: "",
      element: "",
    },

    {
      item: true,
      background: "#C2D9F8",
      id: uniqueId(),
      title: (
        <div className="menuItem">
          <span>Dashboard</span>
          <Typography
            variant="span"
            sx={{ fontSize: "14px", marginLeft: "6px" }}
          >
            ډشبورډ
          </Typography>
        </div>
      ),
      icon: Dashboard,
      href: "/Private/Home",
      path: "/Private/Home",
      element: (
        <div id="Dashboard">
          <NavigationButons />
        </div>
      ),
    },

    {
      item: true,
      background: "#D9CCF5",
      id: uniqueId(),
      title: (
        <div className="menuItem">
          <span>Announcements</span>
          <Typography
            variant="span"
            sx={{ fontSize: "14px", marginLeft: "6px" }}
          >
            اعلانونه
          </Typography>
        </div>
      ),
      icon: Campaign,
      href: "/Private/announcement",
      path: "/Private/announcement",
      element: (
        <div id="Announcement">
          <Announcement />
        </div>
      ),
    },

    {
      item: true,
      background: "#BCE7EC",
      id: uniqueId(),
      title: (
        <div className="menuItem">
          <span>Tenant Registration</span>
          <Typography
            variant="span"
            sx={{ fontSize: "14px", marginLeft: "6px" }}
          >
            د مستأجر ثبت
          </Typography>
        </div>
      ),
      icon: PersonAddAlt1,
      href: "/Private/TanantRegister",
      path: "/Private/TanantRegister",
      element: (
        <div id="TenantRegistration">
          <TanantRegister />
        </div>
      ),
    },

    {
      item: true,
      background: "#BCE3CE",
      id: uniqueId(),
      title: (
        <div className="menuItem">
          <span>Received Payments</span>
          <Typography
            variant="span"
            sx={{ fontSize: "14px", marginLeft: "6px" }}
          >
            ترلاسه شوې پیسې
          </Typography>
        </div>
      ),
      icon: Payments,
      href: "/Private/Reveivedamount",
      path: "/Private/Reveivedamount",
      element: (
        <div id="ReceivedPayments">
          <PaymentCollection />
        </div>
      ),
    },

    {
      item: true,
      background: "#F7D5B8",
      id: uniqueId(),
      title: (
        <div className="menuItem">
          <span>Assign Tenant</span>
          <Typography
            variant="span"
            sx={{ fontSize: "14px", marginLeft: "6px" }}
          >
            مستأجر ګمارل
          </Typography>
        </div>
      ),
      icon: AssignmentInd,
      href: "/Private/tenantassigment",
      path: "/Private/tenantassigment",
      element: (
        <div id="TenantAssignment">
          <TenantAssignment />
        </div>
      ),
    },
  ];

  return {
    router: {
      SinglePage: [
        {
          path: "/",
          element: (
            <div className="menuItem">
              <Login />
            </div>
          ),
        },
        {
          path: "/Branch",
          element: (
            <div id="Login">
              <Branch />
            </div>
          ),
        },
        {
          path: "/login",
          element: (
            <div id="Login">
              <Login />
            </div>
          ),
        },
      ],

      Menu: [
        {
          path: "/Private/",
          element: <Navigate to="/Private/Home" replace />,
        },
        ...menuItems,
      ],
    },
  };
};

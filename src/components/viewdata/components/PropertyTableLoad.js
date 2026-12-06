import React, { useEffect, useState } from "react";
import FormTable from "../../table/FormTable";
import { useDispatch } from "react-redux";
import { GetRequest } from "../../../redux/actions/GetRequest";
import SubPropertyTable from "./subPropertyTable";

const PropertyTableLoad = ({ url, userToken, triggerReload }) => {
  const dispatch = useDispatch();
  const [propertydata, setPropertydata] = useState([]);

  const loadProperties = async () => {
    const response = await dispatch(GetRequest(url, userToken, ""));
    if (response?.data) {
      setPropertydata(response.data);
    }
  };

  // Load table initially
  useEffect(() => {
    loadProperties();
  }, []);

  // Reload when triggerReload changes
  useEffect(() => {
    loadProperties();
  }, [triggerReload]);

  return propertydata && propertydata.length > 0 ? (
    <SubPropertyTable data={propertydata} />
  ) : (
    <p>No properties found</p>
  );
};

export default PropertyTableLoad;

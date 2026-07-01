"use client";

import React from "react";
import { useSelector } from "react-redux";
import SearchResultCard from "./SearchResultCard";
import { Divider } from "@mui/material";

const SearchResult = ({
  latitude_key,
  longitude_key,
  setActiveField,
  area_key,
  formik,
  fieldName,
}) => {
  const { ride } = useSelector((store) => store);

  return (
    <div className="absolute top-10 left-0 right-0 z-10 bg-white rounded-md p-2 border max-h-[50vh] overflow-y-scroll shadow-md hide-scrollbar">
      {ride.results?.map((item) => (
        <React.Fragment key={item.place_id || item.display_name}>
          <SearchResultCard
            item={item}
            latitude_key={latitude_key}
            longitude_key={longitude_key}
            area_key={area_key}
            setActiveField={setActiveField}
            formik={formik}
            fieldName={fieldName}
          />
          <Divider />
        </React.Fragment>
      ))}
    </div>
  );
};

export default SearchResult;
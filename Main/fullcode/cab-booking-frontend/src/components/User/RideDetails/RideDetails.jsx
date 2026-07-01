"use client";

import React, { useEffect } from "react";
import WestIcon from "@mui/icons-material/West";
import { Avatar, IconButton, Button } from "@mui/material";
import StarIcon from "@mui/icons-material/Star";
import CallIcon from "@mui/icons-material/Call";
import KeyIcon from "@mui/icons-material/Key";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { findRideById } from "@/Redux/Ride/Action";

const RideDetails = ({ rideId }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { ride } = useSelector((store) => store);

  console.log("Driver Data =", ride.rideDetails?.driver);

  useEffect(() => {
    dispatch(findRideById(rideId));
  }, [rideId]);

  useEffect(() => {
    const intervalId = setInterval(() => {
      dispatch(findRideById(rideId));

      if (ride.rideDetails?.status === "COMPLETED") {
        clearInterval(intervalId);
      }
    }, 2000);

    return () => clearInterval(intervalId);
  }, [rideId, ride.rideDetails?.status]);

  const goBack = () => {
    router.back();
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center px-2 lg:px-5 py-2">
        <WestIcon onClick={goBack} className="cursor-pointer" />
        <p className="text-center w-full font-semibold">
          Ride #{rideId}
        </p>
      </div>

      {/* Pickup & Drop */}
      <div className="px-2 lg:px-5 py-5">
        <div className="border rounded-md">
          <div className="flex items-center border-b p-3">
            <span className="pr-5 opacity-70 text-xs font-semibold">
              PICKUP :
            </span>
            <span>{ride.rideDetails?.pickupArea}</span>
          </div>

          <div className="flex items-center p-3">
            <span className="pr-5 opacity-70 text-xs font-semibold">
              DROP :
            </span>
            <span>{ride.rideDetails?.destinationArea}</span>
          </div>
        </div>
      </div>

      {/* Ride Status */}
      <p className="p-2 bg-green-500 text-white text-center font-semibold">
        {ride.rideDetails?.status === "ACCEPTED"
          ? "Driver arriving in 1 min"
          : `Ride ${ride.rideDetails?.status}`}
      </p>

      {/* Driver Card */}
      {ride.rideDetails?.driver && (
        <div className="mx-3 mt-3 border rounded-md bg-blue-50 p-4">
          <h3 className="font-bold text-lg mb-2">Assigned Driver</h3>

          <p>
            <strong>Name:</strong> {ride.rideDetails.driver.name}
          </p>

          <p>
            <strong>Phone:</strong> {ride.rideDetails.driver.mobile}
          </p>

          <p>
            <strong>Vehicle:</strong>{" "}
            {ride.rideDetails.driver.vehicle?.model}
          </p>

          <p>
            <strong>Plate:</strong>{" "}
            {ride.rideDetails.driver.vehicle?.licensePlate}
          </p>
        </div>
      )}

      {/* Map */}
      <div className="flex items-center justify-center w-full h-[42vh]">
        <iframe
          width="100%"
          height="300"
          style={{ border: 0 }}
          loading="lazy"
          src="https://maps.google.com/maps?q=Patna&t=&z=13&ie=UTF8&iwloc=&output=embed"
        />
      </div>

      {/* Vehicle & Driver Info */}
      <div className="px-2 lg:px-5 mt-2">
        <div className="border rounded-md">
          <div className="flex justify-between w-full border-b p-3">
            <div className="flex items-center">
              <Avatar src="https://cdn.pixabay.com/photo/2012/04/13/20/37/car-33556_640.png" />

              <div className="pl-4">
                <p>
                  {ride.rideDetails?.driver?.vehicle?.model}
                </p>
                <p className="text-xs font-semibold opacity-60">
                  Mini Cab
                </p>
              </div>
            </div>

            <div>
              <p className="text-xs">
                {ride.rideDetails?.driver?.vehicle?.licensePlate}
              </p>

              <p className="font-semibold">
                {ride.rideDetails?.driver?.vehicle?.licensePlate
                  ?.split("-")
                  ?.[1] || ""}
              </p>
            </div>
          </div>

          <div className="flex justify-between w-full p-3">
            <div className="flex items-center">
              <Avatar src="https://cdn.pixabay.com/photo/2017/03/27/13/28/man-2178721_640.jpg" />

              <div className="pl-4">
                <p className="font-bold">
                  {ride.rideDetails?.driver?.name}
                </p>

                <p className="text-sm text-gray-600">
                  📞 {ride.rideDetails?.driver?.mobile}
                </p>

                <p className="text-xs flex items-center">
                  4.7
                  <StarIcon className="text-yellow-500 text-sm" />
                </p>
              </div>
            </div>

            <IconButton color="success">
              <CallIcon />
            </IconButton>
          </div>

          {ride.rideDetails?.status === "COMPLETED" ? (
            <Button
              onClick={() =>
                router.push(`/ride/${ride.rideDetails?.id}/payment`)
              }
              variant="contained"
              color="secondary"
              sx={{
                width: "100%",
                padding: ".5rem 0rem",
              }}
            >
              Pay Now
            </Button>
          ) : (
            <div className="flex justify-between items-center bg-yellow-600 text-white py-2 px-3">
              <div className="flex items-center">
                <KeyIcon />
                <p className="ml-4">OTP</p>
              </div>

              <p>{ride.rideDetails?.otp}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default RideDetails;
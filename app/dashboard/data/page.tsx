"use client";
import Header from "@/app/ui/header/dashboardheader";
import ServiceCard from "@/app/ui/serviceCard/ServiceCard";
import React, { useState } from "react";
import { dataArr } from "@/app/utils/services";
import ServiceModals from "@/app/ui/modal/serviceModals";
import { useGetDataID, useGetDataServices } from "@/api/hooks/data";
import { AllServices } from "@/app/utils/interfaces";
import Loader from "@/app/ui/loader/loader";

const Data = () => {
  const [openModal, setOpenModal] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceID, setServiceID] = useState<number | null>(null);

  const { data: dataServices, error, isLoading:dataLoading } = useGetDataServices();
console.log("dataServices", dataServices, "error", error, "isLoading", dataLoading);

    const modifiedDataServices = dataServices?.data?.map((service) => {
      const matchingAirtimeService = dataArr.find((item) => item.code === service.name);
      if (matchingAirtimeService) {
        return {
          ...service,
          description: matchingAirtimeService.description,
          logo: matchingAirtimeService.logo,
        };
      }
      return service as unknown as AllServices;
    });
 
  return (
    <div className="">
      <Header title="Data service" />
      {openModal && (
        <ServiceModals
          serviceName="data"
          setOpenModal={setOpenModal}
          name={serviceName}
          serviceID={serviceID}
        />
      )}
      {dataLoading ?
      // <div className="text-center">Loading...</div>
  <Loader />
      :  (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 w-full gap-y-5 cursor-pointer">
        {modifiedDataServices?.map((service, index) => (
          <div
            key={service.id}
            className=""
            onClick={() => {
              setServiceID(service.id)
              setOpenModal(true) 
              setServiceName(service.name);
            }}
          >
            <ServiceCard
              name={service.name}
              description={service.description}
              logo={service.logo}
            />
          </div>
        ))}
      </div>
      )}
    </div>
  );
};

export default Data;

"use client";
import Header from "@/app/ui/header/dashboardheader";
import ServiceCard from "@/app/ui/serviceCard/ServiceCard";
import React, { useState } from "react";
import { airtime } from "@/app/utils/services";
import ServiceModals from "@/app/ui/modal/serviceModals";
import { useGetAirtimeServices } from "@/api/hooks/airtime";
import { AllServices } from "@/app/utils/interfaces";
import Loader from "@/app/ui/loader/loader";

const Airtime = () => {
  const [openModal, setOpenModal] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceID, setServiceID] = useState<number | null>(null);
  

  const { data: airtimeServices, error, isLoading:airtimeLoading } = useGetAirtimeServices();
  
  const modifiedAirtimeServices = airtimeServices?.data.map((service) => {
    const matchingAirtimeService = airtime.find((item) => item.name === service.name);
    if (matchingAirtimeService) {
      return {
        ...service,
        description: matchingAirtimeService.description,
        logo: matchingAirtimeService.logo,
      };
    }
    return service as AllServices;
  });

  return (
    <>
    <div className="">
      <Header title="Airtime Recharge" />
      {openModal && (
        <ServiceModals
          serviceName="airtime"
          setOpenModal={setOpenModal}
          name={serviceName}
          serviceID={serviceID}
        />
      )}
       {airtimeLoading ? <Loader />:  (
      <div className="grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 w-full gap-y-5 cursor-pointer">
      {modifiedAirtimeServices?.map((service, index) => (
              <div
                key={service.id}
                className=""
                onClick={() => {
                  setOpenModal(true);
                  setServiceName(service.name);
                  setServiceID(service.id);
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
    </>
  );
};

export default Airtime;

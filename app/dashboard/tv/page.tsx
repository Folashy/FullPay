"use client";
import Header from "@/app/ui/header/dashboardheader";
import ServiceCard from "@/app/ui/serviceCard/ServiceCard";
import React, { useState } from "react";
import { payTV } from "@/app/utils/services";
import ServiceModals from "@/app/ui/modal/serviceModals";
import { useGetCableServices } from "@/api/hooks/cable";
import { AllServices } from "@/app/utils/interfaces";
import Loader from "@/app/ui/loader/loader";

const PayTV = () => {
  const [openModal, setOpenModal] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceID, setServiceID] = useState<number | null>(null);
  const { data: cableServices, error, isLoading:cableLoading } = useGetCableServices();
  const modifiedAirtimeServices = cableServices?.data.map((service) => {
    const matchingAirtimeService = payTV.find((item) => item.code === service.name);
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
      <Header title="TV Subscription" />
      {openModal && (
        <ServiceModals
          serviceName="tv"
          setOpenModal={setOpenModal}
          name={serviceName}
          serviceID={serviceID}
        />
      )}
      {cableLoading ? <Loader />:  (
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
              payTV={true}
            />
          </div>
        ))}
      </div>
      )}
    </div>
  );
};

export default PayTV;

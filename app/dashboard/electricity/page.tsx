'use client'
import Header from '@/app/ui/header/dashboardheader';
import ServiceCard from '@/app/ui/serviceCard/ServiceCard';
import React, {useState, useEffect} from 'react';
import { electricity } from '@/app/utils/services';
import ServiceModals from '@/app/ui/modal/serviceModals';
import Cookies from "js-cookie";
import { APP_TOKENS } from "@/app/utils/constants";
import axios from 'axios';
import { useGetDataServices } from '@/api/hooks/data';
import { AllServices } from "@/app/utils/interfaces";
import { useGetElectricityServices } from '@/api/hooks/electricity';
import Loader from '@/app/ui/loader/loader';

const Electricity = () => {
  const [openModal, setOpenModal] = useState(false);
  const [serviceName, setServiceName] = useState("");
  const [serviceID, setServiceID] = useState<number | null>(null);
  
  const { data: electricityServices, error, isLoading:electricityLoading } = useGetElectricityServices();

  const modifiedDataServices = electricityServices?.data.map((service) => {
    const matchingAirtimeService = electricity.find((item) => item.code === service.name);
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
    <Header title="Electricity service" />
    {openModal && (
      <ServiceModals
        serviceName="electricity"
        setOpenModal={setOpenModal}
        name={serviceName}
        serviceID={serviceID}
      />
    )}
    {electricityLoading ? <Loader />:  (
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
  )
}

export default Electricity
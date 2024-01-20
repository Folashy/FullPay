    //@ts-nocheck
"use client";

import React, { useState, useEffect, use } from "react";
import { useForm, zodResolver } from "@mantine/form";
import {
  tvFormValidator,
  educationFormValidator,
  dataFormValidator,
  airtimeFormValidator,
  electricityFormValidator,
} from "@/app/utils/validators/modals/modals";
import { set, z } from "zod";
import DataModal from "./dataModal";
import AirtimeModal from "./airtimeModal";
import EducationModal from "./educationModal";
import TVModal from "./tvModal";
import ElectricityModal from "./electricityModal";
import ConfirmationModal from "./confirmationModal";
import SuccessModal from "./successModal";
import VerificationModal from "./verificationModal";
import { useBuyData } from "@/api/hooks/data";
import { useBuyAirtime } from "@/api/hooks/airtime";
import { useBuyCable } from "@/api/hooks/cable";
import Cookies from 'js-cookie'
import { BuyAirtime } from "@/app/utils/interfaces";
import { useBuyElectricity } from "@/api/hooks/electricity";
import { useVerifyCable } from "@/api/hooks/cable";
import { useVerifyElectricity } from "@/api/hooks/electricity";

interface ServiceModalsProps {
  serviceName: string;
  setOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
  name?: string;
  serviceID?: number | null;
}

const ServiceModals = ({
  serviceName,
  setOpenModal,
  name,
  serviceID,
}: ServiceModalsProps) => {

    //State for all the modals
  const [dataModalOpen, setDataModalOpen] = useState(serviceName === "data");
  const [airtimeModalOpen, setAirtimeModalOpen] = useState(
    serviceName === "airtime"
  );
  const [electricityModalOpen, setElectricityModalOpen] = useState(
    serviceName === "electricity"
  );
  const [educationModalOpen, setEducationModalOpen] = useState(
    serviceName === "education"
  );
  const [tvModalOpen, setTvModalOpen] = useState(serviceName === "tv");
  const [confirmationModalOpen, setConfirmationModalOpen] = useState(false);
  const [successModalOpen, setSuccessModalOpen] = useState(false);
  const [verificationModalOpen, setVerificationModalOpen] = useState(false);

  //Endpoints calling purchasing of the utilities
  const { mutate: buyData, status: dataLoading } = useBuyData([closeConfirmationModal, openLastSuccessModal ]);
  const {mutate: buyAirtime, status:airtimeLoading} = useBuyAirtime([closeConfirmationModal, openLastSuccessModal ]);
  const {mutate: buyCable, status: tvLoading} = useBuyCable([closeConfirmationModal, openLastSuccessModal ]);
  const {mutate: buyElectricity, status:electricityLoading} = useBuyElectricity([closeConfirmationModal, openLastSuccessModal ]);
  const { data:verificationResponse, mutate: verifyCable,  isSuccess:cableSuccess, isError:cableError, status:cableVerifyLoading } = useVerifyCable([closeConfirmationModal, openConfirmationModal ]);
  const { data:electricityResponse, mutate: verifyElectricity,  isSuccess:electricitySuccess, isError:electricityError, status:electricityVerifyLoading } = useVerifyElectricity([closeConfirmationModal, openConfirmationModal ]);
  
  //Form Details for the utilities
  const dataForm = useForm({
    initialValues: {
      data_type: null,
      phone: "",
      amount: "",
    },
    validate: zodResolver(dataFormValidator),
  });

  const airtimeForm = useForm({
    initialValues: {
      phone: "",
      amount: 0,
    },
    validate: zodResolver(airtimeFormValidator),
  });

  const tvForm = useForm({
    initialValues: {
      plan_id: 0,
      smartcard_number: "",
    },
    validate: zodResolver(tvFormValidator),
  });

  const electricityForm = useForm({
    initialValues: {
      meter_type: "",
      meter_no: "",
      amount: "",
    },
    validate: zodResolver(electricityFormValidator),
  });

  const educationForm = useForm({
    initialValues: {
      quantity: 0,
      amount: "",
    },
    validate: zodResolver(educationFormValidator),
  });

  //Function for closing modals
  function closeDataModal() {
    setEducationModalOpen(false);
    dataForm.reset();
    setOpenModal(false);
  }

  function closeAirtimeModal() {
    setAirtimeModalOpen(false);
    airtimeForm.reset();
    setOpenModal(false);
  }

  function closeElectricityModal() {
    setElectricityModalOpen(false);
    electricityForm.reset();
    setOpenModal(false);
  }

  function closeEducationModal() {
    setEducationModalOpen(false);
    educationForm.reset();
    setOpenModal(false);
  }

  function closeTVModal() {
    setTvModalOpen(false);
    tvForm.reset();
    setOpenModal(false);
  }

  function closeConfirmationModal() {
    setConfirmationModalOpen(false);
    serviceName === "data" ? setDataModalOpen(true) : serviceName === "airtime" ? setAirtimeModalOpen(true) : serviceName === "electricity" ? setElectricityModalOpen(true) : serviceName === "education" ? setEducationModalOpen(true) : serviceName === "tv" ? setTvModalOpen(true) : null
  }

  function openConfirmationModal() {
    setConfirmationModalOpen(true);
  }

  function closeVerificationModal() {
    setVerificationModalOpen(false);
  }

  function closeSuccessModal() {
    setSuccessModalOpen(false);
    setOpenModal(false);
  Cookies.remove('transactionOne')
  Cookies.remove('transactionDate')
  Cookies.remove('transactionTwo')
  Cookies.remove('transactionreference')
  }

  function openLastSuccessModal(){
    setConfirmationModalOpen(false);
    setSuccessModalOpen(true);
  }


//Function for handling proceed buttons
  function handleDataSubmit(values: z.infer<typeof dataFormValidator>) {
    console.log("values", values);
    setDataModalOpen(false);
    setConfirmationModalOpen(true);
  }

  function handleAirtimeSubmit(values: z.infer<typeof airtimeFormValidator>) {
    console.log("values", values);
    setAirtimeModalOpen(false);
    setConfirmationModalOpen(true);
  }

  function handleElectricitySubmit(
    values: z.infer<typeof electricityFormValidator>
  ) {;
    // setElectricityModalOpen(false);
    // setConfirmationModalOpen(true);
    // setVerificationModalOpen(true);
    const payload = {
      service_id :  serviceID,
      meter_number: electricityForm.values.meter_no,
      meter_type: electricityForm.values.meter_type,
     }
    verifyElectricity(payload)
  }

  function handleEducationSubmit(
    values: z.infer<typeof educationFormValidator>
  ) {
    console.log("values", values);
    setEducationModalOpen(false);
    setVerificationModalOpen(true);
  }

  function handleTVSubmit(values: z.infer<typeof tvFormValidator>) {
    // console.log("values", values);
    // setTvModalOpen(false);
    // setVerificationModalOpen(true);
    verifyCable({
      plan_id : tvForm.values.plan_id,
      smartcard_number: tvForm.values.smartcard_number
     })
  }

  function handleSuccessSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSuccessModalOpen(false);
    Cookies.remove('transactionOne')
    Cookies.remove('transactionDate')
    Cookies.remove('transactionTwo')
    Cookies.remove('transactionreference')
    serviceName === "data" ? setDataModalOpen(true) : serviceName === "airtime" ? setAirtimeModalOpen(true) : serviceName === "electricity" ? setElectricityModalOpen(true) : serviceName === "education" ? setEducationModalOpen(true) : serviceName === "tv" ? setTvModalOpen(true) : null
  }

  let service: unknown;

  switch (serviceName) {
    case "data":
      service = dataForm.values;
      break;
    case "airtime":
      service = airtimeForm.values;
      break;
    case "electricity":
      service = electricityForm.values;
      break;
    case "education":
      service = educationForm.values;
      break;
    case "tv":
      service = tvForm.values;
      break;
    default:
      break;
  }
  function handleConfirmationSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (serviceName === "data") {
    buyData({
        plan_id: serviceID as number,
        phone_number: dataForm.values.phone,
      });
    } else if (serviceName === "airtime") {
      let payload = {
        network_id: serviceID as number,
        amount: airtimeForm.values.amount,
        phone_number: airtimeForm.values.phone,
      }
      buyAirtime(payload);
    } else if (serviceName === "tv") {
      const payload = {
        plan_id: serviceID as number,
        smartcard_number: tvForm.values.smartcard_number,
        amount: extractAmount(searchValue) ?? 0,
      }
      buyCable(payload);
    }
    else if (serviceName === "electricity"){
      console.log("It called this electricity endpoint")
      const payload = {
        service_id:serviceID as number,
        meter_number: electricityForm.values.meter_no,
        meter_type:electricityForm.values.meter_type,
        amount:electricityForm.values.amount,
    }
    console.log("payload", payload);
    
      buyElectricity(payload)
    }
    // setConfirmationModalOpen(false);
    // setSuccessModalOpen(true)
  }

  const [searchValue, onSearchChange] = useState('');
  console.log(searchValue, "searchValue");
  
  function extractAmount(inputString:string) {
    const nairaIndex = inputString.lastIndexOf('₦');
      const amountString = inputString.substring(nairaIndex + 1);
      const amount = parseFloat(amountString);
      if (!isNaN(amount)) {
        return amount;
      }
  }

function serviceLoading (){
  if (serviceName === "data"){
    return dataLoading
  }else if (serviceName === "airtime"){
    return airtimeLoading
} else if (serviceName === "tv"){
  return tvLoading
} else if (serviceName === "electricity"){
  return electricityLoading
}
}

function verifyServiceLoading(){
  if (serviceName === "tv"){
    return cableVerifyLoading
  } else if (serviceName === "electricity"){
    return electricityVerifyLoading
  }
}
  return (
    <div>
      <DataModal
        dataModalOpen={dataModalOpen}
        serviceID={serviceID !== undefined ? serviceID : null}
        closeDataModal={closeDataModal}
        dataForm={dataForm}
        handleDataSubmit={handleDataSubmit}
        onSearchChange={onSearchChange}
        searchValue={searchValue}
        serviceName={serviceName}
        name = {name}
      />

      <AirtimeModal
        airtimeModalOpen={airtimeModalOpen}
        serviceID={serviceID !== undefined ? serviceID : null}
        closeAirtimeModal={closeAirtimeModal}
        airtimeForm={airtimeForm}
        handleAirtimeSubmit={handleAirtimeSubmit}
        serviceName={serviceName}
        name = {name}
      />

      <ElectricityModal
        electricityModalOpen={electricityModalOpen}
        closeElectricityModal={closeElectricityModal}
        electricityForm={electricityForm}
        handleElectricitySubmit={handleElectricitySubmit}
        serviceName={serviceName}
        name = {name}
      />

      <TVModal
        tvModalOpen={tvModalOpen}
        closeTVModal={closeTVModal}
        serviceID={serviceID !== undefined ? serviceID : null}
        tvForm={tvForm}
        handleTVSubmit={handleTVSubmit}
        onSearchChange={onSearchChange}
        searchValue={searchValue}
        serviceName={serviceName}
        name = {name}
      />

      <EducationModal
        educationModalOpen={educationModalOpen}
        closeEducationModal={closeEducationModal}
        educationForm={educationForm}
        handleEducationSubmit={handleEducationSubmit}
      />

      <ConfirmationModal
        confirmationModalOpen={confirmationModalOpen}
        closeConfirmationModal={closeConfirmationModal}
        handleConfirmationSubmit={handleConfirmationSubmit}
        serviceInfo = {
          serviceName == "airtime" ? airtimeForm.values : serviceName == "data" ? dataForm.values : serviceName == "tv" ? tvForm.values : serviceName == "electricity" ? electricityForm.values :null
      }
      setConfirmationModalOpen = {setConfirmationModalOpen}
        name={name}
        serviceName={serviceName}
        searchValue={searchValue}
        setOpenModal={setOpenModal}
        serviceLoading = {serviceLoading}
        electricityResponse = {electricityResponse}
        verificationResponse = {verificationResponse}
        cableSuccess = {cableSuccess}
        cableError = {cableError}
        electricitySuccess = {electricitySuccess}
        electricityError = {electricityError}
        verifyServiceLoading ={verifyServiceLoading}
      />

      <VerificationModal 
      serviceName={serviceName}
      electricityForm={electricityForm}
      cableForm={tvForm}
      verificationModalOpen={verificationModalOpen}
      closeVerificationModal ={closeVerificationModal}
      setConfirmationModalOpen = {setConfirmationModalOpen}
      setElectricityModalOpen= {setElectricityModalOpen}
      setTvModalOpen={setTvModalOpen}
      serviceID = {serviceID}
      />

      <SuccessModal
        successModalOpen={successModalOpen}
        closeSuccessModal={closeSuccessModal}
        handleSuccessSubmit={handleSuccessSubmit}
        serviceName={serviceName}
        serviceInfo = {electricityForm.values}
      />
    </div>
  );
};

export default ServiceModals;

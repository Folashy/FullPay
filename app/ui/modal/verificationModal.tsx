import React, { useEffect } from "react";
import { Modal, Button } from "@mantine/core";
import { useVerifyCable } from "@/api/hooks/cable";
import { tvFormValidator } from "@/app/utils/validators/modals/modals";
import { z } from "zod";
import { useVerifyElectricity } from "@/api/hooks/electricity";
import Loader from "../loader/loader";

interface VerificationModalProps {
    verificationModalOpen: boolean;
    closeVerificationModal: () => void;
    setConfirmationModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setElectricityModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    setTvModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
    serviceName: string;
    electricityForm: any;
    cableForm: any;
    serviceID: number | null | undefined;
  }

const VerificationModal = ({verificationModalOpen, closeVerificationModal, setConfirmationModalOpen, serviceName, setElectricityModalOpen, setTvModalOpen, electricityForm, cableForm, serviceID }: VerificationModalProps) => {

    const { data:verificationResponse, mutate: verifyCable,  isSuccess:cableSuccess, isError:cableError } = useVerifyCable();
    
const { data:electricityResponse, mutate: verifyElectricity,  isSuccess:electricitySuccess, isError:electricityError } = useVerifyElectricity();

// useEffect(() => {
// if (verificationModalOpen && serviceName === "tv"){
//   verifyCable({
//     plan_id : cableForm.values.plan_id,
//     smartcard_number: cableForm.values.smartcard_number
//    })
//   } 
//   if (verificationModalOpen && serviceName === "electricity"){
//     console.log("electricity form", electricityForm.values);
//     const payload = {
//       service_id :  serviceID,
//       meter_number: electricityForm.values.meter_no,
//       meter_type: electricityForm.values.meter_type,
//      }
//     verifyElectricity(payload)
//     } 
// }, [verificationModalOpen, ]);

useEffect(() => {
  if(verificationModalOpen && serviceName === "tv"){
    verifyCable({
      plan_id : cableForm.values.plan_id,
      smartcard_number: cableForm.values.smartcard_number
     })
    }
}, [verificationModalOpen]);

useEffect(() => {
  if(verificationModalOpen && serviceName === "electricity"){
    const payload = {
      service_id :  serviceID,
      meter_number: electricityForm.values.meter_no,
      meter_type: electricityForm.values.meter_type,
     }
     console.log("payload", payload);
     
    verifyElectricity(payload)
    }
}, [verificationModalOpen]);

    function handleVerificationError(){
      closeVerificationModal()
      serviceName === "electricity" ? setElectricityModalOpen(true) : serviceName === "tv" ? setTvModalOpen(true) :""
    }
  console.log("electricity", verificationResponse);
  
    const cableLoading = !verificationResponse && !cableError && !cableSuccess;
    const electricityLoading = !electricityResponse && !electricityError && !electricitySuccess;

let utilityLoading;
if  (serviceName === "tv"){
 utilityLoading = cableLoading 
 } else if (serviceName === "electricity"){
  utilityLoading = electricityLoading;
 }  
  return (
    <>
   <div>
      <Modal
        opened={verificationModalOpen}
        size="sm"
        onClose={handleVerificationError}
        centered
        radius="lg"
        closeOnClickOutside = {false}
      >

        {utilityLoading ? <div className="text-center "><p className="mb-8">Verifying your {serviceName === "tv" ? 
        "smart card details..." : "meter no. details..."}</p> <Loader isModal={true}/> </div>:
        <form>
         {(serviceName === "tv" && (cableSuccess || verificationResponse)) && 
         <div className="text-center ">
            <h1 className="text-lg font-semibold mb-4">Smart Card Number Verification</h1>
            <h1 className="text-lg font-semibold mb-4">{cableSuccess ? "Successful" : "failed"}</h1>
            {cableSuccess && <div> <p className="font-bold">Owner: {verificationResponse?.data?.message.customer} </p>
       <p className="font-bold">Smart Card Number: {cableForm.values.smartcard_number} </p> 
            </div>}
           
          </div>
          }
              {(serviceName === "electricity" && (electricitySuccess || electricityResponse)) && 
         <div className="text-center ">
            <h1 className="text-lg font-semibold mb-4">Meter Number Verification</h1>
            <h1 className="text-lg font-semibold mb-4">{electricitySuccess ? "Successful" : "failed"}</h1>
            {electricitySuccess && <div> <p className="font-bold">Owner: {electricityResponse?.data?.message.customer} </p>
           <p className="font-bold">Meter Number: {electricityForm.values.meter_no} </p> 
            </div>}
           
          </div>
          }

         {(cableError || electricityError) && <div className="text-center ">
            <h1 className="text-lg font-semibold mb-4">Smartcard Number Verification</h1>
            <h1 className="text-lg font-semibold mb-4">failed</h1>
          </div>}
          <div className="flex gap-8">
            <Button
              type="button"
              size="sm"
              className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
              onClick={handleVerificationError}
              // loading={isLoading}
            >
              Back
            </Button>
           {(verificationResponse || electricityResponse) &&  <Button
            //   type="submit"
              size="sm"
              onClick={()=> {
                closeVerificationModal()
                setConfirmationModalOpen(true);
                }}
              className="mt-6 bg-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
              // loading={isLoading}
            >
              Proceed
            </Button>}
          </div>
        </form>
}
      </Modal>
    </div>

    </>
  );
};

export default VerificationModal;

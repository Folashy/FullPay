import React, { useEffect } from "react";
import { Modal, Button } from "@mantine/core";
import {
  serviceNumbeWord,
  serviceAmount,
  serviceWord,
  serviceNumber,
} from "@/app/utils/helpers/ServiceInformation";

interface ConfirmationModalProps {
  confirmationModalOpen: boolean;
  closeConfirmationModal: () => void;
  setConfirmationModalOpen: (arg0: boolean) => void;
  setOpenModal: (arg0: boolean) => void;
  handleConfirmationSubmit: any;
  name: string | undefined;
  serviceName: string;
  searchValue?: string;
  serviceInfo?: any;
  verificationResponse?: any;
  electricityResponse?: any;
  electricitySuccess?: boolean;
  electricityError?: boolean;
  cableSuccess?: boolean;
  cableError?: boolean;
  serviceLoading: () => string | undefined;
  verifyServiceLoading: () => string | undefined;
}

const ConfirmationModal = ({
  confirmationModalOpen,
  closeConfirmationModal,
  handleConfirmationSubmit,
  searchValue,
  name,
  serviceName,
  serviceInfo,
  setConfirmationModalOpen,
  setOpenModal,
  serviceLoading,
  verificationResponse,
  electricityResponse,
  electricitySuccess,
  electricityError,
  cableSuccess,
  cableError,
  verifyServiceLoading
}: ConfirmationModalProps) => {
  let isLoading = serviceLoading();
  const cableLoading = !verificationResponse && !cableError && !cableSuccess;
  const electricityLoading =
    !electricityResponse && !electricityError && !electricitySuccess;

const isLoadingVerification = verifyServiceLoading();


  return (
    <>
      <div>
        <Modal
          opened={confirmationModalOpen}
          closeOnClickOutside={false}
          size="sm"
          onClose={() => {
            setConfirmationModalOpen(false);
            setOpenModal(false);
          }}
          centered
          radius="lg"
        >
          <form onSubmit={(e) => handleConfirmationSubmit(e)}>
            <div className="text-center ">
              <h1 className="text-lg font-semibold mb-4">
                Payment Confirmation
              </h1>
              {serviceName === "tv" || serviceName === "electricity" ? (
                <>
                  <p className="mb-4">
                    You are about to{" "}
                    {searchValue ? searchValue : `buy ${serviceInfo.amount}`}{" "}
                    naira {`${name} ${serviceName}`} with the following details:{" "}
                  </p>
                  {(serviceName === "tv" && (cableSuccess || verificationResponse)) && 
         <div className="text-center ">

            {cableSuccess && <div> <p className="font-bold">Owner: {verificationResponse?.data?.message.customer} </p>
       <p className="font-bold">Smart Card Number: {serviceInfo.smartcard_number} </p> 
            </div>}
           
          </div>
          }
              {(serviceName === "electricity" && (electricitySuccess || electricityResponse)) && 
         <div className="text-center ">
            {electricitySuccess && <div> <p className="font-bold">Owner: {electricityResponse?.data?.message.customer} </p>
           <p className="font-bold">Meter Number: {serviceInfo.meter_no} </p> 
            </div>}
           
          </div>
          }
                  <p className="mt-4"> Are you sure you want to proceed? </p>
                </>
              ) : (
                <p>
                  You are about to{" "}
                  {searchValue ? searchValue : `buy ${serviceInfo.amount}`}{" "}
                  naira {`${name} ${serviceName}`} on your{" "}
                  {serviceNumbeWord(serviceName)}{" "}
                  {serviceNumber(serviceInfo, serviceName)}. Are you sure you
                  want to proceed?{" "}
                </p>
              )}
            </div>
            <div className="flex gap-8">
              <Button
                type="button"
                size="sm"
                className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                onClick={closeConfirmationModal}
                // loading={isLoading}
              >
                Back
              </Button>
              <Button
                type="submit"
                size="sm"
                className="mt-6 bg-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                loading={isLoadingVerification === "pending"}
              >
                Proceed
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </>
  );
};

export default ConfirmationModal;

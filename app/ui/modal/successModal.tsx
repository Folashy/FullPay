import React, { FormEvent, useEffect, useState } from 'react'
import {
    Modal,
    Button,
  } from "@mantine/core";
  import Image from "next/image";
import SucessIcon from "@/public/icons/successIcon.svg";
import Cookies from 'js-cookie'
import { serviceNumbeWord } from '@/app/utils/helpers/ServiceInformation';
import { serviceDetails } from '@/app/utils/helpers/ServiceInformation';


interface SuccessModalProps {
    successModalOpen: boolean;
    closeSuccessModal: () => void;
    handleSuccessSubmit: (e: FormEvent<HTMLFormElement>) => void;
    serviceName: string;
    serviceInfo: any;
    }

const SuccessModal = ({successModalOpen, closeSuccessModal, handleSuccessSubmit, serviceName, serviceInfo }:SuccessModalProps) => {
  console.log("Service name", serviceName);
  

  let transactionOne = Cookies.get('transactionOne');
  let transactionDate = Cookies.get('transactionDate');
  let transactionTwo = Cookies.get('transactionTwo');
  let transactionreference = Cookies.get('transactionreference');

  useEffect(() => {
    transactionOne = Cookies.get('transactionOne');
    transactionDate = Cookies.get('transactionDate');
    transactionTwo = Cookies.get('transactionTwo');
    transactionreference = Cookies.get('transactionreference');
  }, [transactionOne, transactionDate, transactionTwo, transactionreference]);

  let meterDetails;
  
useEffect(()=> {
  meterDetails = serviceInfo.meter_no;
}, [serviceName, serviceInfo, successModalOpen])
  console.log("sucess modal", "service Info", serviceInfo, "serviceName", serviceName);
  
  return (
    <>
      <div>
        <Modal
          opened={successModalOpen}
          closeOnClickOutside= {false}
          size="lg"
          onClose={closeSuccessModal}
          centered
          radius="lg"
        >
          <form onSubmit={(e) => handleSuccessSubmit(e)} className="px-4">
            <div className="bg-[#00C255] w-40 rounded-lg h-12 flex justify-center items-center gap-4 mx-auto">
              <Image src={SucessIcon} alt="Success icon" />
              <p className="text-white text-base font-desktopWeight">Successful</p>
            </div>
            <div className=" ">
              <p className="text-sm font-normal mt-3 mb-4 text-center">
                Thank you for using MPay service
              </p>
              <h3 className="text-sm font-semibold">
                Transaction details
              </h3>
            <div className="border-2 rounded-xl border-[#A1A4A2] bg-[#F1F6FF] h-28 mt-6 flex justify-between items-center py-16 px-8">
              <div>
                <div className="text-sm">
                  <p className="font-semibold">{serviceDetails(serviceName)}</p>
                  <p>{transactionOne}</p>
                </div>
                <div className="text-sm mt-4">
                  <p className="font-semibold">
                    {/* {serviceName ="airtime" ? 'Phone no.' : serviceName ="tv" ? "Smart Card/ ewallet No." : serviceName ="Data" ? "Phone no." : serviceName ="electricity" ? "meter no." : ""} */}
                    {serviceNumbeWord(serviceName)}
                  </p>
                  <p>{serviceName === "electricity" ? "432423234"
                       :transactionTwo}</p>
                </div>
              </div>
              <div>
                <div className="text-sm">
                  <p>Date</p>
                  <p className="font-semibold">{transactionDate}</p>
                </div>
                <div className="text-sm mt-4">
                  <p>Transaction id</p>
                  <p className="font-semibold">{transactionreference}</p>
                </div>
              </div>
              <div></div>
            </div>
            </div>
            <div className="flex gap-8">
              <Button
                type="button"
                size="sm"
                className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                onClick={closeSuccessModal}
                // loading={isLoading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="mt-6 bg-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                // loading={isLoading}
              >
                Buy again
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </>
  )
}

export default SuccessModal
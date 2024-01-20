import React from 'react'
import {
    Modal,
    Button,
    TextInput,
    NumberInput,
    Select,
    Textarea,
  } from "@mantine/core";

  interface DataModalProps {
    closeElectricityModal: () => void;
    electricityModalOpen: boolean;
    electricityForm: any;
    handleElectricitySubmit: any;
    name: string | undefined;
    serviceName: string;
  }

export const ElectricityModal = ({closeElectricityModal, electricityForm, handleElectricitySubmit, electricityModalOpen, name, serviceName }:DataModalProps) => {
  return(
  <>
  <div>
        <Modal
          opened={electricityModalOpen}
          size="lg"
          onClose={closeElectricityModal}
          centered
          radius="lg"
          closeOnClickOutside= {false}
        >
           <h1 className='font-bold mb-6 text-bg-[#02BCFF]'>BUY {name?.toUpperCase()} UNITS</h1>
          <form onSubmit={electricityForm.onSubmit(handleElectricitySubmit)}>
            <Select
              label="Meter type"
              placeholder="Meter type"
              size="lg"
              className="flex-grow rounded-md mb-1"
              withAsterisk
              data={[
                { value: "prepaid", label: "Prepaid" },
                { value: "postpaid", label: "Postpaid" },
              ]}
              {...electricityForm.getInputProps("meter_type")}
            />
            <TextInput
              placeholder="Meter number"
              label="Meter number"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...electricityForm.getInputProps("meter_no")}
            />
            <NumberInput
              placeholder="Amount"
              label="Amount"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...electricityForm.getInputProps("amount")}
            />
                {/* <Textarea
                withAsterisk
              placeholder="Reference"
              label="Reference"
              size="lg"
              className="flex-grow rounded-md mb-1 mt-4"
              {...electricityForm.getInputProps("reference")}
              /> */}
            <div className="flex gap-8">
              <Button
                type="button"
                size="sm"
                className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                onClick={closeElectricityModal}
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
                proceed
              </Button>
            </div>
          </form>
        </Modal>
      </div>
  </>
      )
    }
    
    export default ElectricityModal
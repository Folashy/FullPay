import React from 'react'
import {
    Modal,
    Button,
    TextInput,
    NumberInput,
    Select,
  } from "@mantine/core";
import { useDataOptions } from '@/api/hooks/data';
import { dataFormValidator } from '@/app/utils/validators/modals/modals';

  interface DataModalProps {
    closeDataModal: () => void;
    dataModalOpen: boolean;
    dataForm: any;
    handleDataSubmit: any;
    serviceID: number | null;
    onSearchChange: React.Dispatch<React.SetStateAction<string>>;
    searchValue: string;
    name : string | undefined;
    serviceName : string;
  }

export const DataModal = ({closeDataModal, dataModalOpen, dataForm, handleDataSubmit, serviceID, onSearchChange, searchValue, name }:DataModalProps) => {
  const { dataOptions, isLoading } = useDataOptions(serviceID as number);

  
  return (
    <>
 <div>
        <Modal
          opened={dataModalOpen}
          size="lg"
          onClose={closeDataModal}
          centered
          radius="lg"
          closeOnClickOutside= {false}
        >
          <h1 className='font-bold mb-6 text-bg-[#02BCFF]'>BUY {name?.toUpperCase()} DATA</h1>
          <form onSubmit={dataForm.onSubmit(handleDataSubmit)}>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
            {/* <Select
              label="Data type"
              placeholder="Data type"
              size="lg"
              className="flex-grow rounded-md mb-1"
              withAsterisk
              data={dataOptions}
              {...dataForm.getInputProps("data_type")}
            /> */}
               <Select
              label="Data type"
              placeholder="Data type"
              size="lg"
              className="flex-grow rounded-md mb-1"
              withAsterisk
              data={dataOptions}
              onSearchChange={onSearchChange}
              searchValue={searchValue}
              closeOnClickOutside= {false}
              {...dataForm.getInputProps("data_type")}
            />
            <TextInput
              placeholder="Phone number"
              label="Phone number"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...dataForm.getInputProps("phone" as string)}
            />
            {/* <TextInput
              placeholder="Amount"
              label="Amount"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...dataForm.getInputProps("amount")}
            /> */}
            <div className="flex gap-8">
              <Button
                type="button"
                size="sm"
                className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                onClick={closeDataModal}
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
            </>
          )}
    
          </form>
        </Modal>
      </div>
    </>
  )
}

export default DataModal
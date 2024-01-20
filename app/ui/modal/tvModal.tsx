import React from 'react'
import {
    Modal,
    Button,
    TextInput,
    Select,
    Textarea
  } from "@mantine/core";
  import { useCableOptions } from '@/api/hooks/cable';


  interface DataModalProps {
    closeTVModal: () => void;
    tvModalOpen: boolean;
    tvForm: any;
    handleTVSubmit: any;
    serviceID: number | null;
    onSearchChange: React.Dispatch<React.SetStateAction<string>>;
    searchValue: string;
    name: string | undefined;
    serviceName: string | undefined;
  }

export const TVModal = ({closeTVModal, tvForm, handleTVSubmit, tvModalOpen, serviceID, onSearchChange, searchValue, serviceName, name }:DataModalProps) => {
  const { cableOptions, isLoading } = useCableOptions(serviceID as number);
  return(
  <>
  <div>
        <Modal
          opened={tvModalOpen}
          size="lg"
          onClose={closeTVModal}
          centered
          radius="lg"
          closeOnClickOutside= {false}
        >
           <h1 className='font-bold mb-6 text-bg-[#02BCFF]'>BUY {name?.toUpperCase()} SUBSCRIPTION</h1>
          <form onSubmit={tvForm.onSubmit(handleTVSubmit)}>
          {isLoading ? (
            <div>Loading...</div>
          ) : (
            <>
            <Select
              label="Bouquet"
              placeholder="Bouquet"
              size="lg"
              className="flex-grow rounded-md mb-1"
              withAsterisk
              data={cableOptions}
              onSearchChange={onSearchChange}
              searchValue={searchValue}
              {...tvForm.getInputProps("plan_id")}
            />
            <TextInput
              placeholder="Smartimes Smartcard /ewallet number"
              label="Smartimes Smartcard /ewallet number"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...tvForm.getInputProps("smartcard_number")}
            />
            <div className="flex gap-8">
              <Button
                type="button"
                size="sm"
                className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                onClick={closeTVModal}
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
    
    export default TVModal
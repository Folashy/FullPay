import React from 'react'
import {
    Modal,
    Button,
    TextInput,
    NumberInput,
  } from "@mantine/core";

  interface DataModalProps {
    closeAirtimeModal: () => void;
    airtimeModalOpen: boolean;
    airtimeForm: any;
    handleAirtimeSubmit: any;
    serviceID: number | null;
    serviceName : string;
    name : string | undefined;
  }

export const AirtimeModal = ({closeAirtimeModal, airtimeModalOpen,airtimeForm, handleAirtimeSubmit, serviceID, serviceName, name }:DataModalProps) => {
  return (
<>
<div>
<Modal
  opened={airtimeModalOpen}
  size="lg"
  onClose={closeAirtimeModal}
  centered
  closeOnClickOutside= {false}
  radius="lg"
>
  <form onSubmit={airtimeForm.onSubmit(handleAirtimeSubmit)}>
  <h1 className='font-bold mb-6 text-bg-[#02BCFF]'>BUY {name?.toUpperCase()} AIRTIME</h1>
    <NumberInput
      placeholder="Amount e.g. 3500"
      label="Amount"
      size="lg"
      withAsterisk
      className="flex-grow rounded-md mb-1 mt-4"
      parser={(value) => value.replace(/\₦\s?|(,*)/g, '')}
      formatter={(value) =>
        !Number.isNaN(parseInt(value))
          ? `₦ ${value}`.replace(/\B(?<!\.\d*)(?=(\d{3})+(?!\d))/g, ',')
          : '₦ '
      }
      {...airtimeForm.getInputProps("amount")}
    />
    <TextInput
      placeholder="Phone number"
      label="Phone number"
      size="lg"
      withAsterisk
      className="flex-grow rounded-md mb-1 mt-4"
      {...airtimeForm.getInputProps("phone")}
    />
 
    <div className="flex gap-8">
      <Button
        type="button"
        size="sm"
        className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
        onClick={closeAirtimeModal}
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

export default AirtimeModal
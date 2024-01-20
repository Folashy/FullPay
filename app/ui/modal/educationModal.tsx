import React from 'react'
import {
    Modal,
    Button,
    TextInput,
    NumberInput
  } from "@mantine/core";

  interface DataModalProps {
    closeEducationModal: () => void;
    educationModalOpen: boolean;
    educationForm: any;
    handleEducationSubmit: any;
  }

export const EducationModal = ({closeEducationModal, educationForm, handleEducationSubmit, educationModalOpen }:DataModalProps) => {
  return(
  <>
     <div>
        <Modal
          opened={educationModalOpen}
          size="lg"
          onClose={closeEducationModal}
          centered
          radius="lg"
        >
          <form onSubmit={educationForm.onSubmit(handleEducationSubmit)}>
            <NumberInput
              placeholder="Quantity"
              label="Quantity"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...educationForm.getInputProps("quantity")}
            />
            <TextInput
              placeholder="Amount"
              label="Amount"
              size="lg"
              withAsterisk
              className="flex-grow rounded-md mb-1 mt-4"
              {...educationForm.getInputProps("amount")}
            />
            <div className="flex gap-8">
              <Button
                type="button"
                size="sm"
                className="mt-6 text-primary border-primary w-full hover:bg-[#02BCFF] font-secondary text-sm rounded-xl h-12"
                onClick={closeEducationModal}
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
    
    export default EducationModal
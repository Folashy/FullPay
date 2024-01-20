"use client";
import CopyBtn from "@/app/ui/copyButton/copyBtn";
import { Button, Modal, TextInput, Stack } from "@mantine/core";
import React, { ReactNode, useState } from "react";

interface FundWalletFormProps {
    title?: string;
    banks: string[];
    text: string;
    logo?: ReactNode;
    btnText?: string;
}
const FundWalletForm = ({
    title,
    banks,
    logo,
    text,
    btnText,
}: FundWalletFormProps) => {
    const [modalOpen, setModalOpen] = useState(false);
    const handleModalOpen = () => {
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
    };

    return (
        <div className="w-full">
            {title && (
                <h1 className="text-2xl text-[#002262] font-medium text-center">
                    {title}
                </h1>
            )}
            {logo && <div className="mt-12 flex justify-center">{logo}</div>}
            <p className="text-[#FF6666] text-base text-center mt-6">{text}</p>
            <div className="mt-3">
                {banks.map((bank, index) => (
                    <div
                        key={index}
                        className="flex justify-between items-center border border-[#E5E5E5] rounded-md px-4 py-2 mt-2">
                        <p className="text-base">{bank}</p>
                        <CopyBtn value={bank} />
                    </div>
                ))}
            </div>
            {btnText && (
                <>
                    <Button
                        size="lg"
                        className="mt-6 bg-primary hover:bg-[#02BCFF] font-secondary rounded-lg"
                        onClick={handleModalOpen}>
                        {btnText}
                    </Button>
                    <Modal
                        opened={modalOpen}
                        onClose={handleModalClose}
                        title="Payment Details"
                        size={300}
                        centered
                        >
                        <Stack>
                            <TextInput
                                placeholder="Amount Sent (NGN)"
                                label="Amount Sent "
                                size="md"
                                className="flex-grow rounded-md  mt-2"
                            />
                            <TextInput
                                placeholder="Narration"
                                label="Narration"
                                size="md"
                                className="flex-grow rounded-md  mt-2"
                            />
                        </Stack>
                        <div className="flex justify-between px-4">
                            <Button
                                type="submit"
                                size="sm"
                                className="mt-6 text-primary border-primary font-secondary text-sm"
                                // loading={isLoading}
                                onClick={handleModalClose}>
                                Cancel
                            </Button>
                            <Button
                                type="submit"
                                size="sm"
                                className="mt-6 bg-primary hover:bg-[#02BCFF] font-secondary text-sm"
                                // loading={isLoading}
                                onClick={handleModalClose}>
                                Notify Admin
                            </Button>
                        </div>
                    </Modal>
                </>
            )}
        </div>
    );
};

export default FundWalletForm;

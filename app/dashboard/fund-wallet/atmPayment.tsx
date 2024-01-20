import React from "react";
import Mat from "@/public/assets/lowerMat.svg";
import { TextInput, Button, Select } from "@mantine/core";
import { z } from "zod";
import { useForm, zodResolver } from "@mantine/form";
import { atmPaymentFormValidator } from "@/app/utils/validators/dashboard/atmPayment";

const ATMPayment = () => {
  const atmPaymentForm = useForm({
    initialValues: {
      amount: "",
      total: "",
      gateway: "",
    },
    validate: zodResolver(atmPaymentFormValidator),
  });

  function handleATMPayment(values: z.infer<typeof atmPaymentFormValidator>) {
    console.log("values", values);
  }

  return (
    <div>
      <form onSubmit={atmPaymentForm.onSubmit(handleATMPayment)}>
        <div className="flex gap-10 mt-16">
          <div className="w-1/12">Amount</div>
          <div className="w-full">
            <TextInput radius="md" size="md" withAsterisk
                         	{...atmPaymentForm.getInputProps("amount")}
            ></TextInput>
          </div>
        </div>
        <div className="flex gap-10 mt-8">
          <div className="w-1/12">Total</div>
          <div className="w-full">
            <TextInput radius="md" size="md" withAsterisk              	{...atmPaymentForm.getInputProps("total")}></TextInput>
          </div>
        </div>
        <div className="flex gap-10 mt-8">
          <div className="w-1/12">Gateway</div>
          <div className="w-full">
                   <Select
                placeholder="Select Gateway"
                data={[
                  { value: 'paystack', label: 'Paystack' },
                  { value: 'flutterwave', label: 'Flutterwave' },
                ]}
                radius="md" size="md"
                withAsterisk
                {...atmPaymentForm.getInputProps("gateway")}
              />
          </div>
        </div>
        <Button
          type="submit"
          size="md"
          className="mt-12 bg-primary hover:bg-[#02BCFF] font-secondary rounded-lg"
        >
          Continue Payment
        </Button>
      </form>
    </div>
  );
};

export default ATMPayment;

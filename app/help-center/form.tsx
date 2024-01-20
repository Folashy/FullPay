"use client";
import React from "react";
import { TextInput, Textarea, Button, Divider } from "@mantine/core";
import { useForm, zodResolver } from "@mantine/form";
import { z } from "zod";
import { helpCenterValidator } from "../utils/validators/dashboard/helpCenter";

const HelpForm = () => {
  const helpCenterForm = useForm({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      request: "",
    },
    validate: zodResolver(helpCenterValidator),
  });

  function handleSubmitRequest(values: z.infer<typeof helpCenterValidator>) {
    console.log("values", values);
    
  }
  return (
    <div className="flex flex-col lg:flex-row md:px-8 lg:px-24 lg:gap-8">
      <div className="w-full lg:w-1/2">
        <div className=" lg:w-full mt-12 mb-8">
          <h1 className="text-3xl md:text-4xl lg:text-4xl bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent font-desktopWeight">
            <span className="">Need Assistance We're Here to Help!</span>
           
         
          </h1>
        </div>
        <p>
          Our dedicated support is ready to assist you. each out for help with
          any questions concerns or technical issues.
        </p>
      </div>
      <div className="w-full lg:w-1/2 border-2 rounded-[40px] border-[#A1A4A2] pt-10 px-10">
        <form onSubmit={helpCenterForm.onSubmit(handleSubmitRequest)}>
          <p className="font-semibold mb-8">Tell us how we can help</p>
          <Divider my="md" className="w-full" />
          <TextInput
            placeholder="Enter your first name"
            label="First Name"
            withAsterisk
            size="md"
            radius="md"
            className="flex-grow rounded-md mb-1 mt-8"
            {...helpCenterForm.getInputProps("first_name")}
          />
          <TextInput
            placeholder="Enter your last name"
            label="Last Name"
            withAsterisk
            size="md"
            radius="md"
            className="flex-grow rounded-md mb-1 mt-4"
            {...helpCenterForm.getInputProps("last_name")}
          />
          <TextInput
            placeholder="Enter your email"
            label="Email"
            withAsterisk
            size="md"
            radius="md"
            className="flex-grow rounded-md mb-4 mt-4"
            {...helpCenterForm.getInputProps("email")}
          />
          <Textarea
            placeholder="Enter your message"
            label="Your comment"
            size="lg"
            radius="md"
            minRows={3}
            maxRows={4}
            withAsterisk
          />
             <div className="flex justify-center md:justify-end px-4">
               <Button
                           type="submit"
                           size="lg"
                           className="mt-6 bg-primary w-40 hover:bg-[#02BCFF] font-secondary text-sm"
                           // loading={isLoading}
                         >
                          Send message
                         </Button>
             </div>
        </form>
      </div>
    </div>
  );
};

export default HelpForm;

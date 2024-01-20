'use client'

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Benefit from "@/public/assets/benefitFrame.svg";
import Mat from "@/public/assets/lowerMat.svg";
import BgPaint from "@/public/assets/bgPaint1.svg"
import { ReactElement, forwardRef } from "react";
import { useDisclosure } from '@mantine/hooks';
import { _allCountries } from "../utils/countries";
import {
  TextInput,
  PasswordInput,
  Stack,
  Button,
  Group,
  Text,
  Select,
} from "@mantine/core";
import { z } from "zod";
import { signupFormValidator } from "../utils/validators";
import { useForm, zodResolver } from "@mantine/form";
import ReactCountryFlag from "react-country-flag";
import AuthNav from "../ui/navbar/authNav";
interface ItemProps extends React.ComponentPropsWithoutRef<"div"> {
  flag: string;
  label: string;
  description: string;
}
import { useRegister } from "@/api/hooks/auth";


// eslint-disable-next-line react/display-name
export const SelectItem = forwardRef<HTMLDivElement, ItemProps>(
  ({ flag, label, description, ...others }: ItemProps, ref) => (
    <div ref={ref} {...others} key={label}>
      <Group noWrap>
        <ReactCountryFlag countryCode={flag} svg />
        <div>
          <Text size="sm">{label}</Text>
        </div>
      </Group>
    </div>
  )
);

const Signup = () => {
  const [visible, { toggle }] = useDisclosure(false);
  const {data: registerData, mutate: register, status } = useRegister()

  const signupForm = useForm({
    initialValues: {
      first_name: "",
      last_name: "",
      email: "",
      password: "",
      confirm_password: "",
      phone_number: "",
      phone_code: "+234",
      referral_code: "",
      client_type : ""
    },
    validate: zodResolver(signupFormValidator),
  });

  function handleSignup(values: z.infer<typeof signupFormValidator>) {
    const { phone_code, ...payload } = values;
    payload.phone_number = phone_code + payload.phone_number;
    values.phone_number = values.phone_code + values.phone_number
    console.log('values', values);
    register(values)
    
  }
  const isLoading = status === "pending";
  return (
    <div className="">
       	<AuthNav />
      <div>
      <Image src={BgPaint} alt="Background design" className="absolute top-0 h-screen z-0" />
      </div>
      <div className="h-fit lg:h-screen w-full flex justify-center items-center z-50 mt-24 md:mt-20">
        <div className=" md:w-full lg:w-[982px] xl:w-7/12 h-[621px]">
          <div className="lg:flex h-full lg:gap-20">
            <div className="w-full lg:w-1/2 h-full flex justify-center items-center">
              <div className="lg:w-full md:w-fit w-9/12">
                <div className=" lg:w-full text-center">
                  <h1 className="text-desktopHeadingMobile md:text-desktopHeading font-desktopWeight">
                    <span className="text-primary">Create </span>
                    <span className="text-[#0160A2]">an </span>
                    <span className="text-[#0284C6]">a</span>
                    <span className="text-[#02BCFF]">ccount</span>
                  </h1>
                </div>
                <div>
                  <form className="w-full md:w-full mt-2 mx-auto" onSubmit={signupForm.onSubmit(handleSignup)}>
                    <TextInput
                      placeholder="First Name"
                        label="First Name"
                        withAsterisk
                      size="sm"
                      className="flex-grow rounded-md mb-1"
                      {...signupForm.getInputProps("first_name")}
                    />
                        <TextInput
                      placeholder="Last Name"
                        label="Last Name"
                        withAsterisk
                      size="sm"
                      className="flex-grow rounded-md mb-1"
                      {...signupForm.getInputProps("last_name")}
                    />
                        <TextInput
                      placeholder="Email"
                        label="Email"
                        withAsterisk
                      size="sm"
                      className="flex-grow rounded-md mb-1"
                      {...signupForm.getInputProps("email")}
                    />
      
      <div className="flex gap-2 items-center mb-1">
            <Select
              placeholder=""
              searchable
              data={_allCountries}
              itemComponent={SelectItem}
              error="Choose a country code"
              label="Phone Number"
              filter={(value, item) =>
                item.label!.toLowerCase().includes(value.toLowerCase().trim()) ||
                item.description
                  .toLowerCase()
                  .includes(value.toLowerCase().trim())
              }
              size="sm"
              classNames={{
                input: "w-[125px]",
              }}
              {...signupForm.getInputProps("phone_code")}
            />
                          <TextInput
                      placeholder="Phone Number"
                        withAsterisk
                      size="sm"
                      className="flex-grow rounded-md mt-6"
                      {...signupForm.getInputProps("phone_number")}
                    />
                    </div>
                        <PasswordInput
                      placeholder="Password"
                        label="Password"
                        defaultValue="secret"
                        visible={visible}
                        onVisibilityChange={toggle}
                        withAsterisk
                      size="sm"
                      className="flex-grow rounded-md mb-1"
                      {...signupForm.getInputProps("password")}
                    />
                      <PasswordInput
                      placeholder="Confirm Password"
                        label="Confirm Password"
                        defaultValue="secret"
                        visible={visible}
                        onVisibilityChange={toggle}
                        withAsterisk
                      size="sm"
                      className="flex-grow rounded-md mb-1"
                      {...signupForm.getInputProps("confirm_password")}
                    />
                        <Select
                label="Registering as a/an"
                placeholder="Select User Type"
                data={[
                  { value: 'individual', label: 'Individual' },
                  { value: 'corporate', label: 'Corporate' },
                ]}
                {...signupForm.getInputProps("client_type")}
              />
                        <TextInput
                      placeholder="Referral Code"
                        label="Referral Code"
                      size="sm"
                      className="flex-grow rounded-md mb-1"
                      {...signupForm.getInputProps("referral_code")}
                    />
                    <p className="text-sm mt-3 text-center">By selecting “Create free account" button, you agree to our <Link className="text-[#02BCFF]" href="/">
              Privacy Policy
            </Link></p>
            <Button
            type="submit"
            size="lg"
            className="mt-6 bg-primary w-full hover:bg-[#02BCFF] font-secondary text-sm"
            loading={isLoading}
          >
            Sign Up
          </Button>
          <div className="text-sm mt-3 text-center"
          style={{ position: 'relative', zIndex: 10000 }}
          >
          Have an account?{" "}
          <Link className="text-[#02BCFF] text-center" href="/login">
            Sign in
          </Link>
        </div>
                  </form>
                </div>
              </div>
            </div>
            <div className="hidden w-1/2 h-full lg:flex justify-center items-center">
              <div className="">
                <Image src={Benefit} alt="Background design" className="w-[390px]" />
              </div>
            </div>
          </div>
        </div>
      
      </div>
      <div>
         <Image src={Mat} alt="Background design" className="" />
      </div>
    </div>
  );
};

export default Signup;

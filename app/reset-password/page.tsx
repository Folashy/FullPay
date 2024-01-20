"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Mat from "@/public/assets/lowerMat.svg";
import { useDisclosure } from "@mantine/hooks";
import BgPaint from "@/public/assets/bgPaint1.svg";
import { TextInput, PasswordInput, Button } from "@mantine/core";
import { z } from "zod";
import { resetPasswordValidator } from "../utils/validators";
import { useForm, zodResolver } from "@mantine/form";
import UnaunthenticatedNav from "../ui/navbar/unaunthenticatedNav1";
interface ItemProps extends React.ComponentPropsWithoutRef<"div"> {
  flag: string;
  label: string;
  description: string;
}

const ResetPassword = () => {
  const [visible, { toggle }] = useDisclosure(false);
  const signupForm = useForm({
    initialValues: {
      email: "",
      password: "",
      confirm_password: "",
    },
    validate: zodResolver(resetPasswordValidator),
  });

  function handleSignup(values: z.infer<typeof resetPasswordValidator>) {
    console.log("values", values);
  }

  return (
    <div className="h-screen w-screen mt-4 md:mt-0">
      <div className="h-fit">
        <UnaunthenticatedNav />
      </div>
      <div className="">
        <Image
          src={BgPaint}
          alt="Background design"
          className="absolute top-0 h-screen"
        />
      </div>

      <div className="h-3/4 lg:h-full w-full flex justify-center items-center">
        <div className="w-10/12 md:w-1/2 lg:w-1/3 xl:w-1/3 2xl:w-1/4">
          <div className="lg:w-full ">
            <div className=" lg:w-full text-center">
              <h1 className="text-desktopHeadingMobile md:text-desktopHeading2 font-desktopWeight w-full">
                <span className="text-primary">Reset y</span>
                <span className="text-[#0160A2]">our </span>
                <span className="text-[#0284C6]">p</span>
                <span className="text-[#02BCFF]">assword</span>
              </h1>
            </div>
            <div>
              <form
                className="w-full mt-6 mx-auto"
                onSubmit={signupForm.onSubmit(handleSignup)}
              >
                <TextInput
                  placeholder="Email"
                  label="Email"
                  withAsterisk
                  size="lg"
                  className="flex-grow rounded-md mb-4"
                  {...signupForm.getInputProps("email")}
                />
                <PasswordInput
                  placeholder="Password"
                  label="Password"
                  defaultValue="secret"
                  visible={visible}
                  onVisibilityChange={toggle}
                  withAsterisk
                  size="lg"
                  className="flex-grow rounded-md mb-4"
                  {...signupForm.getInputProps("password")}
                />
                <PasswordInput
                  placeholder="Confirm Password"
                  label="Confirm Password"
                  defaultValue="secret"
                  visible={visible}
                  onVisibilityChange={toggle}
                  withAsterisk
                  size="lg"
                  className="flex-grow rounded-md mb-4"
                  {...signupForm.getInputProps("confirm_password")}
                />
                <Button
                  type="submit"
                  size="lg"
                  className="mt-6 bg-primary w-full hover:bg-[#02BCFF] font-secondary text-sm"
                  // loading={isLoading}
                >
                  Reset Password
                </Button>
                <div
                  className="flex flex-col md:flex-row items-center md:justify-between w-full z-50"
                  style={{ position: "relative", zIndex: 10000 }}
                >
                  <div className="text-sm mt-3">
                    Don’t have an account?{" "}
                    <Link className="text-[#02BCFF]" href="/signup">
                      sign up
                    </Link>
                  </div>
                  <p className="text-sm mt-2 md:mt-3">
                    {" "}
                    <Link className="text-[#02BCFF]" href="/forget-password">
                      Forget password?
                    </Link>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
      <div>
        <Image
          src={Mat}
          alt="Background design"
          className="absolute bottom-0"
        />
      </div>
    </div>
  );
};

export default ResetPassword;

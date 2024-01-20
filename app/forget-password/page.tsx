'use client'

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Mat from "@/public/assets/lowerMat.svg";
import BgPaint from "@/public/assets/bgPaint1.svg"
import {
  TextInput,
  Button,
} from "@mantine/core";
import { z } from "zod";
import { forgetPasswordValidator } from "../utils/validators";
import { useForm, zodResolver } from "@mantine/form";
import UnaunthenticatedNav from "../ui/navbar/unaunthenticatedNav1";

const ForgetPassword = () => {
  const signupForm = useForm({
	initialValues: {
  	email: "",
	},
	validate: zodResolver(forgetPasswordValidator),
  });

  function handleSignup(values: z.infer<typeof forgetPasswordValidator>) {
	console.log('values', values);
  }

  return (
	<div className="h-screen w-screen">
 	 <div className="h-16 ">
		<UnaunthenticatedNav	/>
	 </div>
              	<div className="">
                    	<Image src={BgPaint} alt="Background design" className="absolute top-0 h-screen" />
                    	</div>

  	<div className="h-3/4 lg:h-full w-full flex justify-center items-center">
        	<div className="w-10/12 md:w-1/2 lg:w-1/3 xl:w-1/3 2xl:w-1/4">
          	<div className="lg:w-full ">
            	<div className=" lg:w-full text-center">
              	<h1 className="text-desktopHeadingMobile md:text-desktopHeading2 font-desktopWeight w-full">
                	<span className="text-primary">Forget y</span><span className="text-[#0160A2]">our </span>
                	<span className="text-[#0284C6]">p</span><span className="text-[#02BCFF]">assword</span>
              	</h1>
            	</div>
            	<div>
              	<form className="w-full mt-6 mx-auto" onSubmit={signupForm.onSubmit(handleSignup)}>
                    	<TextInput
                  	placeholder="Email"
                    	label="Email"
                    	withAsterisk
                  	size="lg"
                  	className="flex-grow rounded-md mb-4"
                  	{...signupForm.getInputProps("email")}
                	/>
        	<Button
        	type="submit"
        	size="lg"
        	className="mt-6 bg-primary w-full hover:bg-[#02BCFF] font-secondary text-sm"
        	// loading={isLoading}
      	>
        	Reset Password
      	</Button>
      	<div className="flex w-full z-50"
        style={{ position: 'relative', zIndex: 10000 }}
        >
          	<div className="text-sm mt-3 text-center w-full">Don’t have an account? <Link className="text-[#02BCFF]" href="/signup">
          	sign up
            	</Link></div>
      	</div>

              	</form>
            	</div>
          	</div>
        	</div>
 


  	</div>
  	<div>
  	<Image src={Mat} alt="Background design" className="absolute bottom-0" />
  	</div>
	</div>
  );
};

export default ForgetPassword;



'use client';
import React from "react";
import MPayIcon from "@/public/icons/MPAY.svg";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@mantine/core";
import { useRouter } from "next/navigation";

const UnaunthenticatedNav = () => {
  const Router = useRouter();
  return (
    <div className="h-20 bg-white w-full px-28 ">
      <div className="flex items-center h-full justify-between">
          <div className="h-fit">
            <Link href="/">
              <Image src={MPayIcon} alt="MPAY Logo" className="" />
            </Link>
          </div>
          <div className="flex gap-4 h-full items-center">
            <div className="">
            {/* <Link href="/signup"> */}
              <Button
                size="sm"
                onClick={()=> Router.push('/signup')}
                className=" bg-primary w-full hover:bg-[#02BCFF] font-normal text-sm"
              >
                Sign Up
              </Button>
              {/* </Link> */}
            </div>
            <div className="">
            {/* <Link href="/login"> */}
              <Button
                size="sm"
                onClick={()=> Router.push('/login')}
                className="border-primary w-full hover:bg-[#02BCFF] font-normal text-sm text-primary"
              >
               Sign in
              </Button>
              {/* </Link> */}
            </div>
          </div>
      </div>
    </div>
  );
};

export default UnaunthenticatedNav;

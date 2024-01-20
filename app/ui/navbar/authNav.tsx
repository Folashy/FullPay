import React from "react";
import MPayIcon from "@/public/icons/MPAY.svg";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@mantine/core";

const AuthNav = () => {
  return (
    <div className="h-16 bg-white px-28 ">
      <div className="flex items-center h-full justify-between gap-2 md:gap-0 mt-8">
          <div className="h-fit">
            <Link href="/">
              <Image src={MPayIcon} alt="MPAY Logo" className="" />
            </Link>
          </div>
          <div className="flex gap-4 h-full items-center ">
          <Link href="/help-center">
       <p>Need help? contact suppot</p>
       </Link>
          </div>
      </div>
    </div>
  );
};

export default AuthNav;

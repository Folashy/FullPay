"use client";
import React from "react";
import {
  Tabs,
  Divider,
  Button,
  CopyButton,
  ActionIcon,
  Tooltip,
  Stack,
  Group,
} from "@mantine/core";
import Image from "next/image";
import VFD from "@/public/logos/vfdBank.svg";
import Monnify from "@/public/logos/monnify.svg";
import CopyBtn from "@/app/ui/copyButton/copyBtn";
import { referral } from "@/app/help-center/faqArr";
// import { Copy, CopySuccess } from "iconsax-react";

const Refer = () => {
  const referralCode = "FD124DG";
  const referralLink = "mpay.com/FD124DG";
  return (
    <div>
      <header className="mt-6 mb-6 ">
        <h1 className="text-desktopHeadingMobile md:text-desktopHeading font-desktopWeight ">
          <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
            Start Referring, Start Earning
          </span>
        </h1>
        <p className="text-base lg:w-2/3">
          Refer friends to MPay and earn exciting rewards. Your journey to
          savings and benefits begins here!
        </p>
      </header>
      <div className="bg-white w-full mx-auto rounded-md shadow-lg shadow-grey-500 pb-6 mt-10">
        <div className="flex flex-col md:flex-row px-6 py-6">
          <div className="w-full">
            <h1 className="text-primary font-bold">
              Total reffered <span className="text-modalgreen ml-3"> 0 </span>
            </h1>
          </div>
          <div className="w-full">
            <h1 className="text-primary font-bold text-center">
              Amount earned{" "}
              <span className="text-modalgreen ml-3"> #20,000.00 NGN</span>
            </h1>
            <div className="text-center">
              <Button
                type="submit"
                size="sm"
                className="my-8 bg-primary hover:bg-[#02BCFF] font-secondary rounded-lg"
              >
                Withdraw
              </Button>
            </div>
          </div>
        </div>
        <div className="flex flex-col md:flex-row md:gap-4 gap-2  overflow-hidden">
          <div className="w-full px-6">
            <Stack>
              <Group noWrap>
                <section className="flex-grow overflow-hidden min-w-80 items-center">
                  <p className="text-sm">Share referral link</p>
                  <div className="bg-white border rounded-[4px] h-11 flex items-center px-4">
                    <p>{referralLink}</p>{" "}
                  </div>{" "}
                </section>
                <div className="shrink-0 self-end">
                       <CopyBtn value ={referralLink} onCopy= "Copy your referral link" onCopied = "Your referral link copied successfully"/>
                </div>
              </Group>
            </Stack>
          </div>
          <div className="w-full px-6">
            <Stack>
              <Group noWrap>
                <section className="flex-grow overflow-hidden min-w-80 items-center">
                  <p className="text-sm">Copy your referral code</p>
                  <div className="bg-white border rounded-[4px] h-11 flex items-center px-4">
                    <p>{referralCode}</p>{" "}
                  </div>{" "}
                </section>
                <div className="shrink-0 self-end">
                  <CopyBtn value ={referralCode} onCopy= "Copy your referral link" onCopied = "Your referral link copied successfully"/>
                </div>
              </Group>
            </Stack>
          </div>
        </div>
      </div>
      <div className="bg-white w-full mx-auto rounded-md shadow-lg shadow-grey-500 pb-6 mt-14">
        <Stack>
          <div className="text-center justify-center py-10">
            <p className="font-bold mb-4">Oops no referrals to show here</p>
            <p className="text-sm">
              Currently, there are no referrals to display. Don't miss out on
              earning rewards!
            </p>
            <p className="text-sm">
              Start sharing your referral links with friends and family to enjoy
              benefits
            </p>
            <p className="text-sm">together</p>
          </div>
        </Stack>{" "}
      </div>
      <Divider my="sm" />
    </div>
  );
};

export default Refer;

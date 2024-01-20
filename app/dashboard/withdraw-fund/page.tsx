"use client";
import React from "react";
import { Tabs, Divider } from "@mantine/core";
import Image from "next/image";
import VFD from "@/public/logos/vfdBank.svg";
import Monnify from "@/public/logos/monnify.svg";

const WithdrawFunds = () => {
    // let depositBanks = ["Wema bank - Abd - 9501818350", "Sterling bank - Abd - 9358413323", "Moniepoint Bank - Abd - 6426318405"];
    // let trnaferBanks = ["Wema bank - Mpay - 9501818350", "Sterling bank - Mpay - 9358413323", "Moniepoint Bank - Mpay - 6426318405"];

    // let depositTitle = "Make transfer into the below account and your wallet will be automatically funded."
    // let transferTitle = "You can make a deposit to any of the following accounts below: Please note that the minimum amount acceptable is 1000 Naira."

    // const depositText = "Payment from ₦0 to ₦5000 attracts 1.00%. Payment from ₦5001 to ₦10000 attracts ₦50.00. Payment from ₦10001 to ₦10000000 attracts ₦100.00"
    // const transferText = "Please note that available time for manual funding is between 7AM to 7PM"

    return (
        <div>
            <header className="mt-6 mb-6">
                <h1 className="text-desktopHeadingMobile md:text-desktopHeading font-desktopWeight ">
                    <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                        Withdraw Your Funds
                    </span>
                </h1>
                <p className="text-base">
                    Choose a convenient method to withdraw your funds.
                </p>
            </header>
            <Divider my="sm" />
            <div className="mt-4">
                <Tabs defaultValue="first">
                    <Tabs.List grow position="center">
                        <Tabs.Tab
                            value="first"
                            className="font-semibold font-primary text-lg text-primary">
                            Withdraw To Wallet
                        </Tabs.Tab>
                        <Tabs.Tab
                            value="second"
                            className="font-semibold font-primary text-lg text-primary">
                            Withdraw To Bank Account
                        </Tabs.Tab>
                    </Tabs.List>
                    <Tabs.Panel value="first" pt="xs">
                        <div className="mt-12">
                            {/* <div className="w-full">
            <FundWalletForm title={depositTitle} banks = {depositBanks} logo={ <Image src={VFD} alt="VFD Bank Logo" />} text={depositText}/>
        </div>
          <div className="mt-32">
            <FundWalletForm banks = {depositBanks} logo={ <Image src={Monnify} alt="Monnify Bank Logo" />} text={depositText}/>
          </div> */}
                        </div>
                    </Tabs.Panel>
                    <Tabs.Panel value="second" pt="xs">
                        <div></div>
                    </Tabs.Panel>
                </Tabs>
            </div>
        </div>
    );
};

export default WithdrawFunds;

'use client'
import React from 'react'
import { Tabs, Divider } from '@mantine/core';
import FundWalletForm from './fund-wallet-form';
import Image from "next/image";
import VFD from "@/public/logos/vfdBank.svg";
import Monnify from "@/public/logos/monnify.svg";
import ATMPayment from './atmPayment';


const FundWallet = () => {
  let depositBanks = ["Wema bank - Abd - 9501818350", "Sterling bank - Abd - 9358413323", "Moniepoint Bank - Abd - 6426318405"];
  let trnaferBanks = ["Wema bank - Mpay - 9501818350", "Sterling bank - Mpay - 9358413323", "Moniepoint Bank - Mpay - 6426318405"];



  let depositTitle = "Make transfer into the below account and your wallet will be automatically funded."
  let transferTitle = "You can make a deposit to any of the following accounts below: Please note that the minimum amount acceptable is 1000 Naira."

  const depositText = "Payment from ₦0 to ₦5000 attracts 1.00%. Payment from ₦5001 to ₦10000 attracts ₦50.00. Payment from ₦10001 to ₦10000000 attracts ₦100.00"
  const transferText = "Please note that available time for manual funding is between 7AM to 7PM"

  return (
    <div>
      <header className='mt-6 mb-6'>
      <h1 className="text-desktopHeadingMobile md:text-desktopHeading font-desktopWeight ">
                    <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">Fund  Your Wallet</span>
                  
                  </h1>
        <p className='text-base'>Choose a convenient method to add your funds to your MPay wallet.</p>
      </header>
      <Divider my="sm" />
      <div className="mt-4">
        <Tabs defaultValue="first">
        <Tabs.List grow position="center">
          <Tabs.Tab  value="first" className='font-semibold font-primary text-lg text-primary'>Transfer to self account</Tabs.Tab>
          <Tabs.Tab value="second" className='font-semibold font-primary text-lg text-primary'>Fund wallet with ATM Payment</Tabs.Tab>
          <Tabs.Tab value="third" className="font-semibold font-primary text-lg text-primary">Bank Deposit</Tabs.Tab>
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
        <ATMPayment />
        </Tabs.Panel>
        <Tabs.Panel value="third" pt="xs">
        <div className="w-full mt-12">
            <FundWalletForm title={transferTitle} banks = {trnaferBanks} text={transferText} btnText="I have made payment"/>
        </div>
        </Tabs.Panel>
            </Tabs>
      </div>

     
    </div>
  )
}

export default FundWallet
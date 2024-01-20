'use client'
import React from 'react'
import Card from './card'
import Image from "next/image";
import Purse from "@/public/icons/Color-3.svg";
import Money from "@/public/icons/Money-2.svg";
import ClientTransactionHistory from './transactionHistory';
import { useGetBalance } from '@/api/hooks/balance';
import Cookies from "js-cookie";

const Dashboard = () => {
  const {data: balance, isLoading: balanceLoading, isError: balanceError } = useGetBalance()
  const [showBalance, setShowBalance] = React.useState(true);
  const firstName = Cookies.get("mpay_firstname");

  return (
    <div className="mt-4">
      <div className="w-full text-left px-0">
      <h1 className="text-xl md:text-desktopHeading2 font-desktopWeight w-full">
        <span className="text-primary">Welcome </span><span className="text-[#0160A2]">back, </span>
        {/* <span className="text-[#0284C6]">p</span> */}
        <span className="text-[#02BCFF]">{firstName}</span>
      </h1>
        </div>
      {showBalance &&  <div className="flex flex-col md:flex-row w-full justify-between md:gap-6 lg:gap-12 mt-12" 
        style={{zIndex: -1}}
        >
    <div className="w-full md:w-1/2 ">
      <Card description="Wallet balance" amount = {balance?.data?.wallet_balance} buttonTxt="Fund wallet" image={<Image src={Purse} alt="Fund Wallet Image" />} link="/dashboard/fund-wallet" />
    </div>
    <div className="w-full md:w-1/2">
      <Card description="Commission" amount = {balance?.data?.commission_balance} buttonTxt="Withdraw" link="/dashboard/withdraw-fund" image={<Image src={Money} alt="Fund Wallet Image" />}/>
    </div>
        </div> }

        <div className="">
          <ClientTransactionHistory 
          setShowBalance={setShowBalance} 
          showBalance = {showBalance} />
        </div>
    </div>
  )
}

export default Dashboard
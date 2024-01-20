"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import MenuSquare from "@/public/icons/menu-square.svg";
import MPayIcon from "@/public/icons/MPAY.svg";
import SmartPhoneWifiIcon from "@/public/icons/smartphone-wifi.svg";
import SmartPhoneIcon from "@/public/icons/smart-phone-03.svg";
import BulbIcon from "@/public/icons/bulb.svg";
import Logout from "@/public/icons/logout-02.svg";
import TVIcon from "@/public/icons/tv-smart.svg";
import GraduationIcon from "@/public/icons/graduationCap.svg";
import WalletIcon from "@/public/icons/wallet-02-1.svg";
import UserIcon from "@/public/icons/user-add-02.svg";
import AgreementIcon from "@/public/icons/agreement-01.svg";
import { NavLink, Stack, Box } from "@mantine/core";
import { createStyles } from "@mantine/core";
import { useLogout } from "@/api/hooks/auth";
import { modals, closeAllModals } from "@mantine/modals";
import { Text } from "@mantine/core";

const useNavStyles = createStyles(() => ({
  navLink: {
    "&[data-active='true']": {
    borderRadius: "10px",
    border: "1px solid grey",
    },
    "&:hover": {
        borderRadius: "10px",
        border: "1px solid grey",
    },
    
  },
}));

const routes = [
  {
    route: "/dashboard",
    label: "Dashboard",
    icon: <Image src={MenuSquare} alt="Dashboard icon" className="" />
  },
  {
    route: "/dashboard/data",
    label: "Buy Internet Data",
    icon: <Image src={SmartPhoneWifiIcon} alt="Smart Phone Wifi Icon" className="" />
  },
  {
    route: "/dashboard/airtime",
    label: "Buy Airtime",
    icon: <Image src={SmartPhoneIcon} alt="Smart Phone Icon" className="" />
  },
  {
    route: "/dashboard/tv",
    label: "Pay TV",
    icon: <Image src={TVIcon} alt="TV Icon" className="" />
  },
  {
    route: "/dashboard/electricity",
    label: "Pay Electricity",
    icon: <Image src={BulbIcon} alt="Bulb Icon" className="" />
  },
  // {
  //   route: "/dashboard/education",
  //   label: "Pay Education",
  //   icon: <Image src={GraduationIcon} alt="Graduation Icon" className="" />
  // },
  {
    route: "/dashboard/fund-wallet",
    label: "Fund Wallet",
    icon: <Image src={WalletIcon} alt="Wallet Icon" className="" />
  },
  {
    route: "/dashboard/withdraw-fund",
    label: "Withdraw Fund",
    icon: <Image src={WalletIcon} alt="Wallet Icon" className="" />
  },
  {
    route: "/dashboard/referral",
    label: "Refer Someone",
    icon: <Image src={UserIcon} alt="User Icon" className="" />
  },
  // {
  //   route: "/dashboard/partner-with-us",
  //   label: "Partner With Us",
  //   icon: <Image src={AgreementIcon} alt="Agreement Icon" className="" />
  // },
];

function Sidebar() {
  const { classes } = useNavStyles();
  const [active, setActive] = useState(0);
  const logout = useLogout();

  function handleLogout() {
    console.log("it works");
    
    modals.openConfirmModal({
      title: <Text className="font-secondary">Please confirm your action</Text>,
      children: <Text size="sm">Are you sure you want to log out?</Text>,
      labels: { confirm: "Yes, logout", cancel: "No, Cancel" },
      confirmProps: { color: "red", className: "bg-red-600 hover:bg-red-500" },
      onCancel: closeAllModals,
      onConfirm: logout,
    });
  }

  return (
    <div className=" h-screen w-full border-2 bg-white"
      style={{zIndex: 5000}}
      >
      <Stack
        spacing={4}
        className="relative mb-auto text-lg text-white font-secondary bg-paycelerBlue h-full px-4 py-2"
      >
          <Box 
          className="mt-6"
          >
                  <Link href="/">
          <Image src={MPayIcon} alt="MPAY Logo" className="" />
          </Link>
          </Box>
          <div className="mt-8">
        {routes.map((route, index) => (
            <Box w={220} className="mb-3">
          <>
            <NavLink
              key={route.label}
              active={active === index}
              variant="light"
              color="gray"
              label={
                <span className="text-[#002262] text-base font-mpayNormal">
                  {route.label}
                </span>
              }
              component={Link}
              href={route.route}
              className={classes.navLink}
              icon={route.icon}
              onClick={() => setActive(index)}
            ></NavLink>
          </>
          </Box>
        ))}
        </div>

        <Box 
             onClick={handleLogout}
        className="flex absolute bottom-10 gap-3 cursor-pointer">
            <div> <Image src={Logout} alt="Background design" className="" /></div>
            <div className="text-[#002262] font-secondary text-base mpayNormal">Logout</div>
        </Box>

      </Stack>
    </div>
  );
}

export default Sidebar;

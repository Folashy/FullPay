import Image from "next/image";
import Airtel from "@/public/logos/airtel.svg";
import MTN from "@/public/logos/mtn.svg";
import GLO from "@/public/logos/glo.svg";
import NineMobile from "@/public/logos/nineMobile.svg";
import Smile from "@/public/logos/smile.svg";
import Spectranet from "@/public/logos/spectranet.svg";
import DSTV from "@/public/logos/DSTV.svg";
import Startimes from "@/public/logos/startime.svg";
import GOTV from "@/public/logos/GOTV.svg";
import showmax from "@/public/logos/showmax.svg";
import WAEC1 from "@/public/logos/WAEC1.svg";
import WAEC2 from "@/public/logos/WAEC2.svg";
import JAMB from "@/public/logos/JAMB.svg";
import IBEDC from "@/public/logos/ibedc.svg";
import AEDC from "@/public/logos/AEDC.svg";
import EKEDC from "@/public/logos/ekedc.svg";
import EEDC from "@/public/logos/EEDC.svg";
import IKEDC from "@/public/logos/ikeja.svg";
import JED from "@/public/logos/jos.svg";
import KADUNA from "@/public/logos/KADUNA.svg";
import KANO from "@/public/logos/kano.svg";
import PHED from "@/public/logos/phed.svg";
import Benin from "@/public/logos/benin.svg";
import APLE from "@/public/logos/APLE.png";


// export const dataArr = [
//     {   
//         code: "AIRTEL",
//         name: "Airtel Data", 
//         description: "Airtel Data -get instant top up",
//         logo: <Image src={Airtel} alt="Dashboard icon" />
//     },
//     {
//         code: "MTN",
//         name: "MTN Data", 
//         description: "MTN Data -get instant top up",
//         logo: <Image src={MTN} alt="Dashboard icon" />
//     },
//     {
//         code: "GLO",
//         name: "GLO Data", 
//         description: "Glo data -get instant top up",
//         logo: <Image src={GLO} alt="Dashboard icon" />
//     },
//     {
//         code: "9MOBILE",
//         name: "9Mobile Airtime VTU", 
//         description: "MTN Data -get instant top up",
//         logo: <Image src={NineMobile} alt="Dashboard icon" />
//     },
//     {
//         name: "Smile Network Payment", 
//         description: "Internet -get instant top up",
//         logo: <Image src={Smile} alt="Dashboard icon" />
//     },
//     {
//         name: "GLO Data (SME)", 
//         description: "Glo data -get instant top up",
//         logo: <Image src={GLO} alt="Dashboard icon" />
//     },
//     {
//         name: "Spectranet", 
//         description: "internet -get instant top up",
//         logo: <Image src={Spectranet} alt="Dashboard icon" />
//     }
// ]

export const dataArr = [
    {   
        code: "AIRTEL",
        name: "Airtel Data", 
        description: "Airtel Data -get instant top up",
        logo: <Image src={Airtel} alt="Dashboard icon" />
    },
    {
        code: "MTN",
        name: "MTN Data", 
        description: "MTN Data -get instant top up",
        logo: <Image src={MTN} alt="Dashboard icon" />
    },
    {
        code: "GLO",
        name: "GLO Data", 
        description: "Glo data -get instant top up",
        logo: <Image src={GLO} alt="Dashboard icon" />
    },
    {
        code: "9MOBILE",
        name: "9Mobile Airtime VTU", 
        description: "MTN Data -get instant top up",
        logo: <Image src={NineMobile} alt="Dashboard icon" />
    },
    // {
    //     name: "Smile Network Payment", 
    //     description: "Internet -get instant top up",
    //     logo: <Image src={Smile} alt="Dashboard icon" />
    // },
    // {
    //     name: "GLO Data (SME)", 
    //     description: "Glo data -get instant top up",
    //     logo: <Image src={GLO} alt="Dashboard icon" />
    // },
    // {
    //     name: "Spectranet", 
    //     description: "internet -get instant top up",
    //     logo: <Image src={Spectranet} alt="Dashboard icon" />
    // }
]


export const airtime = [
    {   
        name: "AIRTEL", 
        description: "Airtel Airtime -get instant top up",
        logo: <Image src={Airtel} alt="Dashboard icon" />
    },
    {   
        name: "MTN", 
        description: "MTN Airtime -get instant top up",
        logo: <Image src={MTN} alt="Dashboard icon" />
    },
    {   id: 3,
        name: "GLO", 
        description: "Glo Airtime -get instant top up",
        logo: <Image src={GLO} alt="Dashboard icon" />
    },
    {   id: 4,
        name: "9MOBILE", 
        description: "9Mobile Airtime -get instant top up",
        logo: <Image src={NineMobile} alt="Dashboard icon" />
    },
]


export const payTV = [
    {   code: "DSTV",
        name: "DSTV Subscription", 
        description: "Choose from a range of DSTV bouquets for your entertainment. Easy payments, quick value delivery",
        logo: <Image src={DSTV} alt="Dashboard icon" />
    },
    {   code:"STARTIMES",
        name: "Startimes Subscription", 
        description: "Choose from a range of Startimes bouquets for your entertainment. Easy payments, get reconnected instantly",
        logo: <Image src={Startimes} alt="Dashboard icon" />
    },
    // {
    //     name: "GOtv Payment", 
    //     description: "Choose from a range of GOtv bouquets for your entertainment. Easy payments, quick value delivery",
    //     logo: <Image src={GOTV} alt="Dashboard icon" />
    // },
    // {
    //     name: "ShowMax", 
    //     description: "Choose from a range of ShowMax viewing subscription bouquets for your entertainment. Easy payments, quick value delivery",
    //     logo: <Image src={showmax} alt="Dashboard icon" />
    // },
]

export const education = [
    {
        name: "WAEC Registration PIN",
        description: "WASSCE Registration Token (PIN) For Private Candcodeates- Second Series (2023)",
        logo: <Image src={WAEC1} alt="Dashboard icon" />
    },
    {
        name: "WAEC Result Checker PIN",
        description: "WAEC Result Checking PIN / Scratch Card",
        logo: <Image src={WAEC2} alt="Dashboard icon" />
    },
    {
        name: "JAMB PIN VENDING (UTME & Direct Entry)",
        description: "JAMB PIN VENDING (UTME & Direct Entry)",
        logo: <Image src={JAMB} alt="Dashboard icon" />
    },
   

]

export const electricity = [
    {
        code : "IBEDC",
        name: "IBEDC-Ibadan Electricity Distribution Company",
        description: "Prepaid and Postpaid IBEDC Payment",
        logo: <Image src={IBEDC} alt="Dashboard icon" /> 
    },
    {
        code : "EEDC",
        name: "Enugu Electric - EEDC",
        description: "Prepaid and Postpaid EEDC Payment",
        logo: <Image src={EEDC} alt="Dashboard icon" /> 
    },
    {
        code: "EKO DISCO",
        name: "Eko Electric Payment - EKEDC",
        description: "Prepaid and Postpaid EEDC Payment",
        logo: <Image src={EKEDC} alt="Dashboard icon" /> 
    },
    {
        code: "BENIN DISCO",
        name: "Benin Electricity - BEDC",
        description: "Prepaid and Postpaid BEDC Payment",
        logo: <Image src={Benin} alt="Dashboard icon" /> 
    },
    {
        code: "Kaduna Disco",
        name: "Kaduna Electric - KAEDCO",
        description: "Prepaid and Postpaid KAEDCO Payment",
        logo: <Image src={KADUNA} alt="Dashboard icon" /> 
    },
    {
        code : "ABUJA DISCO",
        name: "Abuja Electricity Distribution Company- AEDC",
        description: "Prepaid and Postpaid AEDC Payment",
        logo: <Image src={AEDC} alt="Dashboard icon" /> 
    },
    {
        code : "Kano Electric",
        name: "KEDCO - Kano Electric",
        description: "Prepaid and Postpaid KEDCO Payment",
        logo: <Image src={KANO} alt="Dashboard icon" /> 
    },
    {
        code : "Jos Disco",
        name: "Jos Electric - JED",
        description: "Prepaid and Postpaid JED Payment",
        logo: <Image src={JED} alt="Dashboard icon" /> 
    },
    {
        code : "IKEJA ELECTRIC",
        name: "Ikeja Electric Payment - IKEDC",
        description: "Prepaid and Postpaid IKEDC Payment",
        logo: <Image src={IKEDC} alt="Dashboard icon" /> 
    },
    {
        code: "PHEDC",
        name: "PHED - Port Harcourt Electric",
        description: "Prepaid and Postpaid PHED Payment",
        logo: <Image src={PHED} alt="Dashboard icon" objectFit="contain"/> 
    },
    {
        code: "Aba Electric (APLE)",
        name: "APLE - Aba Electric (APLE)",
        description: "Prepaid and Postpaid APLE Payment",
        logo: <Image src={APLE} alt="Dashboard icon" width="60"/> 
    },
]
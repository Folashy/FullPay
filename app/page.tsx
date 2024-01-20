"use client";
import React, { useState, useEffect, useRef } from "react";
import UnaunthenticatedNav from "./ui/navbar/unaunthenticatedNav1";
import { Button, Group, Stack } from "@mantine/core";
import Card from "@/app/ui/landingPageCards/Card1";
import Card1 from "./ui/landingPageCards/Card2";
import Card2 from "./ui/landingPageCards/Card3";
import Card3 from "./ui/landingPageCards/Card4";
import ServiceCard from "./ui/landingPageCards/Card";
import FullIcon from "@/public/icons/Money-2.svg";
import Version2 from "@/public/icons/Version-2.svg";
import Version3 from "@/public/icons/Version-4.svg";
import Version4 from "@/public/icons/Color-4.svg";
import Wide from "@/public/icons/Wide.svg";
import Image from "next/image";
import Line from "@/public/icons/Line.svg";
import Circle from "@/public/icons/circle.svg";
import Polygon from "@/public/icons/Polygon.svg";
import Card5 from "./ui/landingPageCards/Card5";
import MPay2 from "@/public/icons/MPay2.svg";
import Background from "@/public/icons/backgroundImage.png";
import Footer from "@/app/ui/footer/Footer";
import Mat from "@/public/assets/lowerMat.svg";
import BgPaint from "@/public/assets/bgPaint1.svg";
import TypewriterText from "./ui/typewriterAnimation/typewriterAnimation";
import { useRouter } from 'next/navigation'

export default function Home() {
    const router = useRouter();
    const sentences = [
        "Effortless Payments",
        "Instant Recharges",
        "Secure Transactions",
    ];

    const buttons = [
        { label: "MTN", backgroundColor: "#5E96FF " },
        { label: "GLO", backgroundColor: "#f66" },
        { label: "SMILE", backgroundColor: "#FFc3c3" },
        { label: "9MOBILE", backgroundColor: "#FFe5e5" },
        { label: "AIRTEL", backgroundColor: "#0bf" },
        // Add more buttons if needed
    ];
    const buttons1 = [
        { label: "DSTV", backgroundColor: "#5E96FF " },
        { label: "GOTV", backgroundColor: "#f66" },
        { label: "STARTIMES", backgroundColor: "#FFc3c3" },
        { label: "SHOWMAX", backgroundColor: "#FFe5e5" },
        // Add more buttons if needed
    ];
    const buttons2 = [
        { label: "WAEC", backgroundColor: "#5E96FF " },
        { label: "NECO", backgroundColor: "#f66" },
        { label: "JAMB", backgroundColor: "#FFc3c3" },

        // Add more buttons if needed
    ];
    const buttons3 = [
        { label: "IKEDC", backgroundColor: "#5E96FF" },
        { label: "EKEDC", backgroundColor: "#f66" },
        { label: "AEDC", backgroundColor: "#FFc3c3" },
        { label: "IBEDC", backgroundColor: "#FFe5e5" },
        { label: "EEDC", backgroundColor: "#0bf" },
        // Add more buttons if needed
    ];

    const divStyle = {
        background: `url(${Background})`,
        backgroundSize: "cover", // or "contain" depending on your needs
        // Set the height as needed
    };

    return (
        <>
            <div>
                <UnaunthenticatedNav />
            </div>
            {/* <div className="flex items-center justify-center">
                 <div className="mx-28  bottom-2 fixed gap-4 px-10 justify-between bg-buttonRed rounded-full flex flex-row z-50">
                    <SmallCard
                        logo={
                            <Image
                                src={SmartPhoneWifiIcon}
                                alt="Dashboard icon"
                            />
                        }
                        name="Buy Data"
                    />

                    <SmallCard
                        logo={
                            <Image src={SmartPhoneIcon} alt="Dashboard icon" />
                        }
                        name="Buy Airtime"
                    />

                    <SmallCard
                        logo={<Image src={BulbIcon} alt="Dashboard icon" />}
                        name="Pay Electricity"
                    />

                    <SmallCard
                        logo={<Image src={TVIcon} alt="Dashboard icon" />}
                        name="Pay Cable"
                    />

                    <SmallCard
                        logo={
                            <Image src={GraduationIcon} alt="Dashboard icon" />
                        }
                        name="Pay Education"
                    />
                </div>
            </div> */}
            <section className="px-10 md:px-24  mt-20 md:mt-28 lg:mt-48 w-full">
                <div className="w-screen">
                    <Image
                        src={BgPaint}
                        alt="Background design"
                        className="absolute top-0 h-screen w-full left-0"
                    />
                </div>
                <div className=" text-center mt-12 w-full">
                    <h1 className="text-4xl md:text-5xl lg:text-7xl font-desktopWeight">
                        <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                            Mabilla Easy Pay: Your Gateway to
                        </span>
                        <TypewriterText sentences={sentences} />
                    </h1>
                </div>
                <div className="mt-6 md:w-3/4 lg:w-1/2 mx-auto justify-center text-center text-sm md:text-base">
                    <p className="text-center ">
                        Simplify your life with one-stop utility payments,
                        mobile top-ups, insurance
                    </p>
                    <p className="text-center ">
                        management, and more—all at your fingertips.
                    </p>
                    <Button
                        // type="submit"
                        onClick={()=>router.push("/signup")}
                        size="md"
                        className="mt-10 md:mt-12 bg-primary hover:bg-[#02BCFF] font-secondary rounded-lg">
                        Start Exploring
                    </Button>
                </div>
                <div className="mt-0">
                <Image
                    src={Mat}
                    alt="Background design"
                    className=""
                />
                </div>
            </section>
                
            <section className="px-10 md:px-28">
                <div className="lg:w-full text-center mt-12">
                    <h1 className="text-2xl md:text-4xl lg:text-5xl font-desktopWeight">
                        <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                            We Provide Awesome Services
                        </span>
                        <p></p>
                    </h1>
                </div>
                <div className="mt-6 md:w-3/4 lg:w-3/4 mx-auto justify-center text-sm text-center px-6 md:px-0 mb-10">
                    <p className="text-center ">
                        Certain things are hard, making payments shouldn't be
                        one of them, MabillaEasyPay.com helps you
                    </p>
                    <p className="text-center ">
                        make payments for services you enjoy right from the
                        comfort of your home or office. The experience
                    </p>
                    <p className="text-center ">
                        of total convenience, fast service delivery and easy
                        payment is just at your fingertips.
                    </p>
                </div>
                <div
                    className=" flex flex-col
                ">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-6">
                        <div className="">
                            <Card
                                header="Instant Mobile Topups"
                                subHeader="Recharge your phone and mobile internet instantly, ensuring you stay connected at all times. Top-up made simple and swift!"
                                buttons={buttons}
                            />
                        </div>
                        <div className="">
                            <Card1
                                header="Tv Cable Subscription"
                                subHeader="Subscribe your favorite TV effortlessly. Enjoy uninterrupted entertainment with a quick and simple subscription process"
                                buttons1={buttons1}
                            />
                        </div>
                        <div className="">
                            <Card2
                                header="Streamlined Result Checker"
                                subHeader="Pay result checkers token hassle-free, making result checkers accessible to all, anywhere anytime"
                                buttons2={buttons2}
                            />
                        </div>
                        <div className="">
                            <Card3
                                header="Utility Bill Payments"
                                subHeader="Pay your electricity, water, gas and any other utility bills seamlessly with just a few taps. Never miss a due d"
                                buttons3={buttons3}
                            />
                        </div>
                    </div>
                    <div className="flex justify-center">
                        <Button
                            // type="submit"
                            onClick={()=>router.push("/signup")}
                            size="md"
                            className="mt-10 lg:mt-12 bg-primary hover:bg-[#02BCFF] font-secondary rounded-lg">
                            Register Now
                        </Button>
                    </div>
                </div>
            </section>
            <section className="md:px-14 lg:px-28  mt-20 md:mt-32">
                <div className="flex flex-col-reverse md:flex-row-reverse lg:flex-row gap-4">
                    <div className="flex gap-4 flex-col md:w-10/12 lg:w-full">
                        <ServiceCard
                            name="Earn Generous Commissions"
                            description="We offer generous commissions for every transaction you perform for customers."
                            logo={
                                <Image
                                    src={FullIcon}
                                    width={64}
                                    height={64}
                                    alt="Dashboard icon"
                                />
                            }
                            customClass="angled-card-1"
                        />
                        <ServiceCard
                            name="Instant Payouts"
                            description="Need cash quickly? Withdraw your earnings instantly to your wallet bank account."
                            logo={
                                <Image
                                    src={Version3}
                                    width={64}
                                    height={64}
                                    alt="Dashboard icon"
                                />
                            }
                            customClass="angled-card-2"
                        />
                        <ServiceCard
                            name="Start Earning Today"
                            description="Ready to boost your income and grow your business with MPay? Join us and start earning"
                            logo={
                                <Image
                                    src={Version2}
                                    width={64}
                                    height={64}
                                    alt="Dashboard icon"
                                />
                            }
                            customClass="angled-card-3"
                        />
                        <ServiceCard
                            name="Instant Payouts"
                            description="Experience swift wallet crediting to perform quick transactions whenever you need it."
                            logo={
                                <Image
                                    src={Version4}
                                    width={64}
                                    height={64}
                                    alt="Dashboard icon"
                                />
                            }
                            customClass="angled-card-4"
                        />
                    </div>
                    <div className=" ml-10 w-full">
                        <div className="mx-auto w-fit md:mx-0 mb-6">
                            <span className="text-buttonRed font-secondary border inline-flex items-center">
                                <span className="px-2 py-1">Become an agent</span>
                                <Image
                                    src={Wide}
                                    alt="wide"
                                    width={24}
                                    height={24}
                                />
                            </span>
                        </div>
   
                        <h1 className="text-2xl md:text-3xl lg:text-4xl font-desktopWeight">
                            <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                                Join our network of{" "}
                            </span>
                            <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                                outstanding entrepreneurs{" "}
                            </span>
                            <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                                partnering with MPay.{" "}
                            </span>
                        </h1>
                        <p className="text-sm mt-5">
                            Bring the MPay 'easy-payments' experience closer to
                            your network and earn a commission for every
                            transaction you perform for your customers.
                        </p>
                        <p className="text-sm mt-5">
                            Ready to boost your income and grow your business
                            with MPay? Join us and start earning today!
                        </p>
                        <Button
                            // type="submit"
                            onClick={()=>router.push("/signup")}
                            size="md"
                            className="mt-6 bg-primary hover:bg-[#02BCFF] md:w-2/3 lg:w-1/2 font-secondary rounded-lg">
                            Become an Agent
                        </Button>
                    </div>
                </div>
            </section>
            <section className="px-10 md:px-28 mt-20 md:mt-32 lg:mt-28">
                <div className="justify-center text-center">
                    <span className="text-buttonRed font-secondary border inline-flex items-center">
                        <span className="px-2 py-1">Become an agent</span>
                        <Image src={Wide} alt="wide" width={24} height={24} />
                    </span>
                </div>
                <div className="mt-6 md:w-3/4 lg:w-3/4 mx-auto justify-center text-sm text-center">
                    <p className="text-center ">
                        Integrate our well-documented API, which allows you to
                        build your custom payment platform and
                    </p>
                    <p className="text-center ">
                        earn by serving a vast user base. Regardless of the
                        scale or complexity of your vision, you can bring it
                    </p>
                    <p className="text-center ">to life with the MPay API.</p>
                    <Button
                        // type="submit"
                        onClick={()=>router.push("/signup")}
                        size="md"
                        className="mt-6 bg-primary hover:bg-[#02BCFF]  font-secondary rounded-lg">
                        Become an Agent
                    </Button>
                    <div className="hidden md:relative mt-10">
                        <div className="flex justify-between">
                            <Image src={Circle} alt="circle" className="z-10" />
                            <Image src={Circle} alt="circle" className="z-10" />
                            <Image src={Circle} alt="circle" className="z-10" />
                        </div>
                        <div className="flex justify-between">
                            <Image
                                src={Polygon}
                                alt="circle"
                                className="-ml-1"
                            />
                            <Image src={Polygon} alt="circle" className="" />
                            <Image
                                src={Polygon}
                                alt="circle"
                                className="-mr-1"
                            />
                        </div>
                        <div className="absolute w-full top-3 left-0">
                            <Image src={Line} alt="line" className="z-1" />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col md:flex-row lg:justify-between gap-10  md:gap-2 lg:gap-10 mt-12 ">
                    <Card5
                        name="Comprehensive API Documentation"
                        description="Developers admire our API documentation for its clarity and ease of integration. We provide you with well-defined articulation and a straightforward integration process, making your development journey smoother."
                    />
                    <Card5
                        name="Dedicated Technical Support"
                        description="Our tech team is at your service around the clock. Whether you encounter technical challenges during integration or need assistance at any point, rely on our expertise. We're here to support you every step of the way."
                    />
                    <Card5
                        name="Uninterrupted Service"
                        description="MPay's services operate seamlessly. Our experts and partners continually work to enhance service delivery, ensuring there are no delays in finalizing transactions. You can trust us for consistent and reliable service uptime."
                    />
                </div>
            </section>
            <section className="px-10 md:px-28 mt-20 md:mt-32 lg:mt-28">
                <div className="flex flex-col md:flex-row gap-4">
                    <div className="  w-full self-auto md:self-center ">
                        <span className="text-buttonRed font-secondary border inline-flex items-center">
                            <span className="px-2 py-1">Why MPay</span>
                            <Image
                                src={MPay2}
                                alt="wide"
                                width={24}
                                height={24}
                            />
                        </span>

                        <h1 className="text-2xl md:text-3xl lg:text-4xl mt-10  font-desktopWeight">
                            <p className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                                Experience the Future of
                            </p>
                            <p className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                                Payments
                            </p>
                        </h1>
                        <p className="text-sm mt-5 md:mt-10 lg:mt-8">
                            MPay is Nigeria's premier payment platform, offering
                            a fast and convenient online payment solution for
                            millions of users. We're dedicated to simplifying
                            your everyday transactions and ensuring they're
                            hassle-free. With MPay, you can conduct swift
                            transactions at your convenience, anytime, and from
                            any device.
                        </p>

                        <Button
                            // type="submit"
                            onClick={()=>router.push("/signup")}
                            size="md"
                            className="mt-6 md:mt-16 lg:mt-9 bg-primary hover:bg-[#02BCFF] md:w-2/3 lg:w-1/2 font-secondary rounded-lg">
                            Become an Agent
                        </Button>
                    </div>
                    <div className="w-full flex flex-col   border-2 rounded-[40px] border-[#A1A4A2] gap-10 py-10 px-10 md:px-1 lg:px-10">
                        <Card5
                            name="Exceptional Customer Support"
                            description="Our highly trained customer support representatives are at your service 24/7, ready to assist you in resolving any issues. We offer multiple channels to reach us, ensuring you receive fast and effective support."
                        />
                        <Card5
                            name="Rapid Service Delivery"
                            description="At MPay, we pledge to provide you with punctual service delivery for all your transactions. We're committed to delivering value promptly, every single time."
                        />
                        <Card5
                            name="Secure and Seamless Payments"
                            description="Rest assured, your payments on MPay are both fast and 100% secure. Experience a smooth payment process without any hiccups. You can pay using your wallet, bank transfer, or card, knowing your transactions are safeguarded."
                        />
                    </div>
                </div>
            </section>
            <section className="px-10 md:px-28 mt-20 md:mt-32 lg:mt-28">
                <div
                    className="rounded-xl py-[113px] px-6 md:px-12 lg:px-32 shadow-md border "
                    style={divStyle}>
                    <div className="lg:w-full text-center ">
                        <h1 className="text-3xl md:text-4xl  font-desktopWeight">
                            <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                                Join MPay Today
                            </span>
                        </h1>
                        <p className="mt-10 text-base">
                            Ready to experience the future of effortless utility
                            payments? Join the MPay community and enjoy the
                            convenience and security of streamlined
                            transactions. Discover a better way to pay with
                            MPay!
                        </p>
                        <Button
                            // type="submit"
                            onClick={()=>router.push("/signup")}
                            size="md"
                            className="mt-10 bg-primary hover:bg-[#02BCFF] font-secondary rounded-lg">
                            Sign Up Here{" "}
                        </Button>
                    </div>
                </div>
            </section>
            <section className="px-10 md:px-28 mt-20 md:mt-32 lg:mt-28 w-full">
                <Footer />
            </section>
        </>
    );
}

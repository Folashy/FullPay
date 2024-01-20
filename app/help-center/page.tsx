import React from "react";
import UnaunthenticatedNav from "../ui/navbar/unaunthenticatedNav1";
import FAQ from "./faq";
import HelpForm from "./form";
import Footer from "../ui/footer/Footer";

const HelpCenter = () => {
    return (
        <>
            <div>
                {/* <AuthNav /> */}
                <UnaunthenticatedNav />
            </div>
            <div className="px-6 md:px-4">
                <div className=" lg:w-full text-center mt-12">
                    <h1 className="text-3xl md:text-4xl lg:text-6xl font-desktopWeight">
                        <span className="bg-gradient-to-r from-[#002262]  to-[#00bbff] bg-clip-text text-transparent">
                            Welcome to the MPay Help center
                        </span>
                    </h1>
                </div>
                <div className="mt-6 md:w-3/4 lg:w-1/2 mx-auto">
                    <p className="text-center ">
                        Your go-to resource for all things MPay. Find answers to
                        your questions and get the support you need.
                    </p>
                </div>
                <div className="mt-10 mb-8">
                    <p className="text-primary text-center text-3xl md:text-4xl font-normal md:font-semibold">
                        FAQS
                    </p>
                    <div className="mb-[640px] md:mb-80">
                        <FAQ />
                    </div>
                </div>

                <div className="mt-8">
                    <HelpForm />
                </div>
            </div>
            <section className="px-10 md:px-28 mt-60 ">
                <Footer />
            </section>
        </>
    );
};

export default HelpCenter;

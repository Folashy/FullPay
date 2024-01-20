import React from "react";
import Facebook from "@/public/icons/Facebook svg.svg";
import Instagram from "@/public/icons/Instagram.svg";
import Twitter from "@/public/icons/X svg.svg";
import Image from "next/image";

const Footer = () => {
    return (
        <footer style={{ padding: "20px" }}>
                {/* Column 1 */}
                <div className="text-primary flex flex-col  justify-between">
                    <p>
                        At MPay, we understand that managing and paying your
                        bills is time-consuming and cumbersome. Which is why we
                        aim to simplify the process with our fast, affordable
                        and 24/7 support for our airtime, data and bills payment
                        services.
                    </p>

                </div>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-10 mt-16 md:mt-20 justify-center lg:justify-around">
            
                {/* Column 2 */}
                <div className="text-primary flex flex-col gap-8">
                <p className="font-bold md:text-sm text-primary">Earn with MPay.com</p>
                    <p>Become an agent</p>
                    <p>Start Earning</p>
                    <p>Agent Academy</p>
                    <p>Partner with Us</p>
                    <p>Terms and Conditions</p>
                </div>

                {/* Column 3 */}
                <div className="text-primary flex flex-col gap-8">
                <p className="font-bold md:text-sm text-primary">About Us</p>
                    <p>Contact Us</p>
                    <p>Help</p>
                    <p>FAQs</p>
                    <p>Blog</p>
                </div>

                {/* Column 4 */}
                <div className="text-primary flex flex-col gap-8">
                <p className="font-bold md:text-sm text-primary">Contact Us</p>
                    <p>09087482377</p>
                    <p>support@mpay.com</p>
                    <div>
                      <p>21A Muyibat Oyefusi </p>
                      <p>Crescent,Omole Phase </p>
                      <p>One, Ikeja,Lagos,</p>
                      <p>Nigeria.</p>
                    </div>
          
                </div>
            </div>
            <div className="flex items-center flex-col">
                        <p className="font-bold text-base mt-10 ">Follow us on Social Media</p>
                        <div className="flex flex-row gap-4 ">
                          <Image src={Facebook} alt="Facebook" width={25} />
                          <Image src={Twitter} alt="Facebook" width={25}  />
                          <Image src={Instagram} alt="Facebook" width={25}  />
                        </div>
                    </div>
        </footer>
    );
};

export default Footer;

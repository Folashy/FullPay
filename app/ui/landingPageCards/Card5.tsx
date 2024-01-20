import React, { ReactNode, useState } from "react";

interface ServiceCardProps {
    name: string;
    description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ name, description }) => {
    return (
        <div className="bg-white w-11/12  py-6 px-6 mx-auto rounded-lg shadow-md shadow-grey-500 ">
            <div className="flex items-center h-full  ">
                <div>
                    <h2 className="text-base text-neutralBlack font-desktopWeight">
                        {name}
                    </h2>
                    <p className="text-xs text-[#283032] font-mpayNormal mt-4">
                        {description}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ServiceCard;

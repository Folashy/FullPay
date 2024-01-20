import React, {ReactNode, useState} from "react";

interface ServiceCardProps {
  name: string;
  logo: ReactNode;
}


const ServiceCard: React.FC<ServiceCardProps> = ({
  name,
  logo,
}) => {
 
 
  return (
    <div className="items-center"
    >
      <div className="flex items-center py-2 flex-col pointer "
      >
        <div className="outline-white ">{logo}</div>
        <div>
          <h2 className="text-base text-white font-desktopWeight">{name}</h2>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

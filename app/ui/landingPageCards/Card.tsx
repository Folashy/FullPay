import React, {ReactNode, useState} from "react";

interface ServiceCardProps {
  name: string;
  description: string;
  logo: ReactNode;
  customClass?: string;
}

interface styleProps {
height?: string;
paddingRight ?: string;
}



  interface containerProps {
    gap?: string;
    }

const ServiceCard: React.FC<ServiceCardProps> = ({
  name,
  description,
  logo,
  customClass
}) => {
  
  let style:styleProps = {}
  let containerStlye:containerProps = {}

 
  return (
    <div className={`w-4/5 md:w-full lg:w-96 h-24 mx-auto rounded-md border bg-gradient-to-r from-[#ECECFFF7]  to-[#FFFFFF] angled-card transform ${customClass}`} 
    style={style}
    >
      <div className="flex items-center h-full ml-4 gap-4"
      style={containerStlye}
      >
        <div className="h-16 w-16">{logo}</div>
        <div>
          <h2 className="text-base text-primary font-desktopWeight">{name}</h2>
          <p className="text-xs text-primary font-mpayNormal mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

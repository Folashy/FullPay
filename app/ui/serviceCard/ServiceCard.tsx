import React, {ReactNode, useState} from "react";

interface ServiceCardProps {
  name: string;
  description: string;
  logo: ReactNode;
  payTV?: boolean;
}

interface styleProps {
height?: string;
paddingRight ?: string;
}

interface logoProps {
  width?: string;
  }

  interface containerProps {
    gap?: string;
    }

const ServiceCard: React.FC<ServiceCardProps> = ({
  name,
  description,
  logo,
  payTV,
}) => {
  
  let style:styleProps = {}
  let logoStlye:logoProps = {}
  let containerStlye:containerProps = {}

  if(payTV) {
    style.height = "135px";
    style.paddingRight = "15px";
    logoStlye.width = "88%";
    containerStlye.gap = "0px";
  }
  return (
    <div className="bg-white w-11/12 h-24 mx-auto rounded-md shadow-md shadow-grey-500 hover:scale-105 duration-500"
    style={style}
    >
      <div className="flex items-center h-full ml-4 gap-4"
      style={containerStlye}
      >
        <div style={logoStlye}>{logo}</div>
        <div>
          <h2 className="text-base text-primary font-desktopWeight">{name}</h2>
          <p className="text-xs text-primary font-mpayNormal mt-1">{description}</p>
        </div>
      </div>
    </div>
  );
};

export default ServiceCard;

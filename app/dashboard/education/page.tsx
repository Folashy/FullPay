'use client'
import Header from '@/app/ui/header/dashboardheader';
import ServiceCard from '@/app/ui/serviceCard/ServiceCard';
import React, {useState} from 'react';
import { education } from '@/app/utils/services';
import ServiceModals from '@/app/ui/modal/serviceModals';

const Education = () => {
  const [openModal, setOpenModal] = useState(false);
  const [serviceName,  setServiceName] = useState('')
  return (
    <div className="">
      <Header title = "Education"/>
      {openModal && <ServiceModals serviceName='education' setOpenModal={setOpenModal} name={serviceName}/>}
      <div className='grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3 w-full gap-y-5 cursor-pointer'>
        {education.map((service, index) => (
          <div key={index} className="" onClick={()=>{setOpenModal(true); setServiceName(service.name)}}>
            <ServiceCard name={service.name} description={service.description} logo={service.logo} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default Education
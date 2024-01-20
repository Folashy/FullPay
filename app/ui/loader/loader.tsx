import React from 'react'
import { RingLoader } from "react-spinners";

interface LoaderProps{
isModal?: boolean; 
}
export const Loader = ({isModal}:LoaderProps) => {
  return (
    <>
   { !isModal ? (
    <div className="h-full w-full flex justify-center items-center">
    <RingLoader color="#002262" />
    </div>
    ) :
    (
        <div className="h-full w-full flex justify-center items-center">
        <RingLoader color="#002262" size={30}/>
        </div>
        )
   }
</>
  )
}

export default Loader
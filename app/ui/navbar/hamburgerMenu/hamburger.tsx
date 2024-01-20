'use client';
import React, {useState} from 'react'
import { Menu } from '@mantine/core';
import Sidebar from '../../sidebar/sidebar';

const Hamburger = () => {
    const [open, setOpen] = useState(false);
    function openSidebar() {
    setOpen(!open);
    }
  return (
    <div 
    className='h-full'
    style={{zIndex: 500}}>
        <div
        className='h-full flex w-fit items-center'
        onClick={openSidebar}
        >
            <div className="border-2 rounded-xl  w-10 h-10 border-primary flex flex-col items-center justify-around py-2 cursor-pointer ml-8">
                <div className="w-4/5 h-[3px] bg-primary"></div>
                <div className="w-4/5 h-[3px] bg-primary"></div>
                <div className="w-4/5 h-[3px] bg-primary"></div>
            </div>
        </div>
        <div className="w-fit relative left-0"
        style={{zIndex: 5000}}
        >
        {open && <Sidebar />}
        </div>
    </div>
  )
}

// const Hamburger = () => {
//     return (
//         <Menu shadow="md" width={200}>
//         <Menu.Target>
//           <HamburgerIcon />
//         </Menu.Target>
  
//         <Menu.Dropdown>
//         <Menu.Item>
//         <Sidebar />
//         </Menu.Item>
//         </Menu.Dropdown>
//       </Menu>
//     )
//     }

export default Hamburger
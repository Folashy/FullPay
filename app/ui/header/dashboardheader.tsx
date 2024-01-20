import React from 'react'

interface HeaderProps {
    title: string;
}

const Header: React.FC<HeaderProps> = ({ title }) => {
    return (
        <div className='flex items-center h-20 pl-5 mb-1'>
          <h1 className='text-2xl font-desktopWeight'>{title}</h1>
        </div>
    );
};

export default Header;

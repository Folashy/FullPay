import React from 'react'
import Hamburger from './hamburgerMenu/hamburger'
import ProfileIcon from './profileIcon'
import Notification from './notification'

const DashboardNav = () => {
  return (
    <div className='h-full bg-white w-full border-2 flex lg:block justify-between'>
      <div className="lg:hidden h-full">
        <Hamburger />
      </div>
      <div className="flex items-center justify-end pr-8  h-full ">
        <div className="border-2 w-fit flex gap-6 items-center p-2 rounded-2xl">
          <Notification />
          <ProfileIcon />
        </div>
      </div>
      </div>
  )
}

export default DashboardNav




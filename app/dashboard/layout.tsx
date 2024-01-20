import React, { ReactNode } from 'react';
import Sidebar from '../ui/sidebar/sidebar';
// import Navbar from '../ui/navbar/navbar';
import DashboardNav from '../ui/navbar/dashboardNavbar';

interface AppLayoutProps {
  children: ReactNode;
}

function Layout({ children }: AppLayoutProps) {
  return (
  
      <div className='flex w-screen h-full'>
        <section className=" max-h-screen overflow-hidden fixed  z-20 hidden lg:block">
          <div className="overflow-y-auto ">
            <Sidebar />
          </div>
        </section>
        
        {/* Main Content */}
        <div className="lg:ml-[250px] w-full">
        <div className='h-[72px] sticky top-0 w-full'>
   <DashboardNav />
      </div>
          <div className='px-5 md:px-10'>
            <section className="order-2 max-h-screen px-5 py-5 overflow-y-auto">
              {children}
            </section>
          </div>
        </div>
      </div>
  );
}

export default Layout;

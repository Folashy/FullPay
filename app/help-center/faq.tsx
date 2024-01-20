'use client'
import React from 'react'
import { Tabs } from "@mantine/core";
import AccordionFAQ from './accordion';
import { popular, account, payments, referral, support } from './faqArr';

const FAQ = () => {

   
  return (
    <>
    <div className='w-4/5 md:w-full lg:w-3/5 mx-auto'>
    <Tabs defaultValue="first" variant="pills" color="white"  className=''>
      <Tabs.List grow className='bg-[#FF6666] py-4 rounded-xl  mt-4'>
        <Tabs.Tab value="first" >Popular Topics</Tabs.Tab>
        <Tabs.Tab value="second">Account and Security</Tabs.Tab>
        <Tabs.Tab value="third">Payments and Transactions</Tabs.Tab>
        <Tabs.Tab value="fouth">Referral Programme</Tabs.Tab>
        <Tabs.Tab value="fifth">Technical Support</Tabs.Tab>
      </Tabs.List>

      <Tabs.Panel value="first" pt="xs">
      <AccordionFAQ  info = {popular}/>
      </Tabs.Panel>
      <Tabs.Panel value="second" pt="xs">
      <AccordionFAQ  info = {account}/>
      </Tabs.Panel>
      <Tabs.Panel value="third" pt="xs">
      <AccordionFAQ  info = {payments}/>
      </Tabs.Panel>
      <Tabs.Panel value="fouth" pt="xs">
      <AccordionFAQ  info = {referral}/>
      </Tabs.Panel>
      <Tabs.Panel value="fifth" pt="xs">
      <AccordionFAQ  info = {support}/>
      </Tabs.Panel>
    </Tabs>
  </div>
  </>
  )
}

export default FAQ
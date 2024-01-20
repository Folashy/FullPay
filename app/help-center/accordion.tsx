import React from 'react';
import { Accordion } from '@mantine/core';
import { IconPlus } from '@tabler/icons-react';

interface AccordionFAQProps {
  info: {
    title: string;
    text: string;
  }[];
}

const AccordionFAQ = ({ info }: AccordionFAQProps) => {
  return (
    <div className='mt-8'>
      <Accordion
      transitionDuration={1000}
        chevron={<IconPlus size="1rem" />}
        styles={{
          chevron: {
            '&[data-rotate]': {
              transform: 'rotate(45deg)',
            },
          },
        }}
      >
        {info.map((item) => (
          <Accordion.Item key={item.title} value={item.title}>
            <Accordion.Control className='text-xl text-[#012262]'>{item.title}</Accordion.Control>
            <Accordion.Panel className='text-xl text-[#6F6C90]'>{item.text}</Accordion.Panel>
          </Accordion.Item>
        ))}
      </Accordion>
    </div>
  );
};

export default AccordionFAQ;

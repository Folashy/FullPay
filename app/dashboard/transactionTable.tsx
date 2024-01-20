    //@ts-nocheck
import React, {useState, useMemo} from 'react'
import { Table, Button, Select } from '@mantine/core';
import { useGetTransactionHistory } from '@/api/hooks/transactionHistory';
import { TransactionHistory } from '../utils/interfaces';
import { Pagination } from '@mantine/core';
import Loader from '../ui/loader/loader';
import dayjs from 'dayjs';
import { TextInput } from '@mantine/core';
import { IconSearch } from '@tabler/icons-react';
import { useDebouncedState } from '@mantine/hooks';

interface TransactionTableProps{
  setCurrentTransaction: React.Dispatch<any>;
  setShowSingleTransaction: React.Dispatch<React.SetStateAction<boolean>>;
  setShowBalance: React.Dispatch<React.SetStateAction<boolean>>;
}

const TransactionTable = ({setShowSingleTransaction, setCurrentTransaction, setShowBalance}:TransactionTableProps) => {
  
const [currentPage, setCurrentPage] = useState(1);
const transactionsPerPage = 20;
const [selected, setSelected] = useState("")
const [searchQuery, setSearchQuery] = useDebouncedState('', 200);
const [value, setValue] = useState('');
const {data: transaction, isLoading: transactionLoading, isError: transactionError, isRefetching: transactionRefetching } = useGetTransactionHistory([value, searchQuery, selected, currentPage])

function handleAll(){
  setSelected("")
}

function handleCompleted(){
  setSelected("success")
}
function handleFailed(){
  setSelected("failed")
}
function handlePending(){
  setSelected("pending")
}

const focusedStyle = {
  textDecoration: "none",
  color: "#000000",
  fontWeight: "400",
};

const selectedStyle = {
  color: "#002262",
  fontWeight: "800",
  fontSize: "17px",
};
const allStyle = selected === "" ? selectedStyle : focusedStyle;
const completedStyle = selected === "success" ? selectedStyle : focusedStyle;
const failedStyle = selected === "failed" ? selectedStyle : focusedStyle;
const pendingStyle = selected === "pending" ? selectedStyle : focusedStyle;

function handleShowTransaction(transaction:TransactionHistory){
  setShowSingleTransaction(true);
  setCurrentTransaction(transaction)
  setShowBalance(false)
}

const rows = useMemo(
  () =>
  transaction?.results?.map((transaction:TransactionHistory) => (
    <tr key={transaction.id}
    onClick={()=>handleShowTransaction(transaction)}
    className='cursor-pointer'
    >
      <td>{transaction.service_type}</td>
      <td>{transaction.transaction_type}</td>
      <td>{transaction.amount}</td>
      <td>{transaction.status}</td>
      <td>{transaction.phone_number}</td>
     <td>{transaction.reference}</td>
      <td>{dayjs(transaction.created_on).format("MMM D, YYYY h:mm A")}</td>
    </tr>
  )),
  [transaction?.results, handleShowTransaction]
);

//ts-ignore
  const totalPages = Math.ceil((transaction?.count || 0) / transactionsPerPage);

  // if (transactionLoading)
  // return ( 
  //   <div className="mt-12">
  //     <Loader />
  //   </div>
  // )

  if (transactionError)
  return(
  <div>Error showing transactions</div>
  )

  // if (transactionRefetching){
  //   return(
  //     <div className="mt-12">
  //       refethcing
  //     </div>
  //   )
  // }

  return (
    <>
        <div className='mb-8 py-8 bg-white shadow-xl px-8 pt-12'>
<h2 className='mb-4 text-primary text-xl md:text-2xl font-semibold'>Transactions History</h2>
<div className='flex gap-8 flex-wrap'>
  <p 
  onClick={handleAll}
  style={allStyle}
  className="cursor-pointer hover:scale-140 duration-300">All</p>
<p   
onClick={handleCompleted}
style={completedStyle}
className="cursor-pointer hover:scale-140 duration-300">Completed</p>
<p 
  onClick={handlePending}
  style={pendingStyle}
className="cursor-pointer hover:scale-140 duration-300">Pending</p>
<p 
  onClick={handleFailed}
  style={failedStyle}
className="cursor-pointer hover:scale-140 duration-300">Failed</p>

</div>

<div className='flex flex-col md:flex-row items-center  my-auto md:gap-6'>
  <div>
  <TextInput 
  className='sm:w-full md:w-72 lg:w-72 mt-8'
  icon= {<IconSearch  />}
  placeholder='Search'
  size='lg'
  value={searchQuery}  
  onChange={(event) => setSearchQuery(event.currentTarget.value)}
  />
  </div>
  <div className='mt-8'>
  <Select
      placeholder="Pick one"
      data={[
        { value: '', label: 'All Services' },
        { value: 'cable', label: 'Cable' },
        { value: 'airtime', label: 'Airtime' },
        { value: 'data', label: 'Data' },
        { value: 'electricity', label: 'Electricity' },
      ]}
      value={value} onChange={setValue as unknown as ((value: string | null) => void) | undefined} size="lg"
    />
  </div>
</div>

    <div className='mt-8 w-full'>
    <Table horizontalSpacing="sm" verticalSpacing="md" fontSize="sm" highlightOnHover={true}>
      <thead >
        <tr style={{backgroundColor : "#EBEEF1"}}>
          <th>Service</th>
          <th>Transaction Type</th>
          <th>Amount</th>
          <th>Status</th>
          <th>Phone Number</th>
          <th>Transaction ID</th>
          <th>Transaction Date</th>
        </tr>
      </thead>
      <tbody>{rows}</tbody>
    </Table>

<div className="mt-8">
  <Pagination value={currentPage} onChange={setCurrentPage} total={totalPages} />
</div> 
    </div> 
    </div>
    </>
  )
}

export default TransactionTable
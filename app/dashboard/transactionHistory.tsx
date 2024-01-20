'use client'
import React, {useState} from 'react'
import TransactionTable from './transactionTable'
import SingleTransaction from './singleTransaction';
import { TransactionHistory } from '../utils/interfaces';

interface ClientTransactionHistoryProps{
  setShowBalance : React.Dispatch<React.SetStateAction<boolean>>;
  showBalance: boolean;
}

const ClientTransactionHistory = ({setShowBalance, showBalance} :ClientTransactionHistoryProps) => {
  const [showSingleTransaction, setShowSingleTransaction] = useState(false);
  const [currentTransaction, setCurrentTransaction] = useState<TransactionHistory | null>(null)
  return (

    <div className="">
      {!showSingleTransaction && <div className="">
        <TransactionTable 
        setShowSingleTransaction = {setShowSingleTransaction}
        setCurrentTransaction= {setCurrentTransaction}
        setShowBalance={setShowBalance}
        />
        </div>}
        {showSingleTransaction && <div className="">
        <SingleTransaction 
        showSingleTransaction= {showSingleTransaction}
        setShowSingleTransaction = {setShowSingleTransaction}
        currentTransaction= {currentTransaction}
        setShowBalance={setShowBalance} 
        showBalance = {showBalance} 
        />
        </div>}

    </div>
  )
}

export default ClientTransactionHistory
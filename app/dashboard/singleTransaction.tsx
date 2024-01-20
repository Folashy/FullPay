    //@ts-nocheck
import React, {useMemo} from "react";
import Header from "../ui/header/dashboardheader";
import { TransactionHistory } from "../utils/interfaces";
import { Table, Button } from "@mantine/core";
import dayjs from "dayjs";
import html2pdf from "html2pdf.js";


interface SingleTransactionProps {
  showSingleTransaction: boolean;
  setShowSingleTransaction: React.Dispatch<React.SetStateAction<boolean>>;
  currentTransaction: TransactionHistory | null;
  setShowBalance : React.Dispatch<React.SetStateAction<boolean>>;
  showBalance: boolean;
}

const SingleTransaction = ({
  showSingleTransaction,
  setShowSingleTransaction,
  currentTransaction,
  setShowBalance, 
  showBalance
}: SingleTransactionProps) => {

    const downloadReceipt = () => {
      const element = document.getElementById("transactionDetailsTable");
    
      if (element) {
        html2pdf(element, {
          margin: 10,
          filename: "Transaction_Details.pdf",
          image: { type: "jpeg", quality: 0.98 },
          html2canvas: { scale: 2 },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
        });
      }
    };
    

    const transactionValues = useMemo(() => {
        return {
          TransactionType: currentTransaction?.transaction_type,
          Amount: currentTransaction?.amount,
          Status: currentTransaction?.amount,
          PhoneNumber: currentTransaction?.phone_number,
          TransactionID: currentTransaction?.reference,
          TransactionDate: dayjs(currentTransaction?.created_on).format("MMM D, YYYY h:mm A"),
        };
      }, []);
      const tableRows = useMemo(() => {
        return Object.entries(transactionValues).map(([label, value]) => (
          <tr key={label}>
            <td>{label}</td>
            <td>{value}</td>
          </tr>
        ));
      }, [transactionValues]);

  return (
    <div className=" bg-white shadow-xl mb-8 py-8 px-12" >
      <div id="transactionDetailsTable">
        <div>
          <Header title={"Transaction Details"} />
        </div>
        <div className="">
         <Table horizontalSpacing="sm" verticalSpacing="md" fontSize="md" striped>
          <tbody>{tableRows}</tbody>
        </Table>
        </div>
      </div>
      <div className="flex justify-end gap-6">
        <Button variant="outline" size="md" radius="md" onClick={()=>{setShowSingleTransaction(false); setShowBalance(true)}}>Cancel</Button>
        <Button className="bg-primary" size="md" radius="md" onClick={downloadReceipt}>Download Receipt</Button>
      </div>
    </div>
  );
};

export default SingleTransaction;

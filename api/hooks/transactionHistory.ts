import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "..";
import { TransactionHistory } from "@/app/utils/interfaces";

export function useGetTransactionHistory(serviceType: (string | number)[] | null = null) {
  const serviceParams = serviceType && serviceType[0] ? `service_type=${serviceType[0]}&` : '';
  const searchParams = serviceType && serviceType[1] ? `search=${serviceType[1]}&` : '';
  const statusParams = serviceType && serviceType[2] ? `status=${serviceType[2]}&` : '';
  const paginationParams = serviceType && serviceType[3] ? `page=${serviceType[3]}&` : '';
  return useQuery({
    queryKey: ["transactionHistory", { serviceType }],
    queryFn: function (){
      const result = axiosInstance.get(`/core/transactions/?${serviceParams}${searchParams}${statusParams}${paginationParams}`);
      return result.then(response => response.data.data);
    },
  });
}

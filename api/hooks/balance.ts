import {  useQuery } from "@tanstack/react-query";
import { axiosInstance } from "..";
import { AxiosResponse } from "axios";
import { GetBalance } from "@/app/utils/interfaces";

export function useGetBalance() {
    return useQuery({
      queryKey: ["balance"],
      queryFn: function (): Promise<AxiosResponse<GetBalance>> {
        let result = axiosInstance.post(`/core/balance/`).then(response => response.data);
        return result;
        
      },
    });
  }
  
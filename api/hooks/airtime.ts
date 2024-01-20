import { UseMutationResult, useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "..";
import { AxiosError, AxiosResponse } from "axios";
import { showNotification } from "@mantine/notifications";
import { z } from "zod";
import { queryClient } from "@/app/providers";
import { ErrorItem } from "@/app/utils/interfaces";
import { TelecomAirtime } from "@/app/utils/interfaces";
import { useMemo, useState } from "react";
import { BuyAirtime } from "@/app/utils/interfaces";
import Cookies from 'js-cookie'

export function useGetAirtimeServices() {
  return useQuery({
    queryKey: ["airtime"],
    queryFn: function (): Promise<AxiosResponse<TelecomAirtime[]>> {
      return axiosInstance.get(`/airtime/services/`).then(response => response.data);
    },
  });
}

export function useGetAirtimeID() {
  return useQuery({
    queryKey: ["airtime"],
    queryFn: function (): Promise<TelecomAirtime[]> {
      return axiosInstance.get(`/airtime/services/`).then(response => {
        const dataItems: TelecomAirtime[] = response.data.map((item: TelecomAirtime) => ({
          id: item.id,
          name: item.name,
        }));
        return dataItems;
      });
    },
  });
}

export function useBuyAirtime(cb?: (() => void)[])
{
  const res = useMutation({
    mutationFn: (payload: BuyAirtime) => axiosInstance.post("/airtime/buy/", payload),
    onSuccess: function (data: AxiosResponse<any, any>) {
      showNotification({
        title: "Operation Successful",
        message: "Airtime purchased successfully!",
        color: "green",
      });
      Cookies.set('transactionOne', data.data.data.amount)
      Cookies.set('transactionDate', data.data.data.created_on)
      Cookies.set('transactionTwo', data.data.data.phone_number)
      Cookies.set('transactionreference', data.data.data.reference)
      cb && cb[1]();
    },
    onError: function (error: AxiosError) {
      const errorData = error.response?.data as ErrorItem;
      showNotification({
        title: "An error occurred",
        message: errorData.error.message || "Error occurred while purchasing airtime",
        color: "red",
      });
      cb && cb[0]();
    },
    onSettled: function () {
      // cb && cb[0]();
      queryClient.invalidateQueries({ queryKey: ["airtime"] });
    },
  });
  return res;
}


// export function BuyAirtime (){

// }





















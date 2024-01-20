import { UseMutationResult, useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "..";
import axios, { AxiosError, AxiosResponse } from "axios";
import { showNotification } from "@mantine/notifications";
import { z } from "zod";
import { queryClient } from "@/app/providers";
import { ErrorItem } from "@/app/utils/interfaces";
import { TelecomCable } from "@/app/utils/interfaces";
import { useMemo } from "react";
import { BuyElecticity, VerifyElectricity } from "@/app/utils/interfaces";
import Cookies from "js-cookie";

export function useGetElectricityServices() {
  return useQuery({
    queryKey: ["electricity"],
    queryFn: function (): Promise<AxiosResponse<TelecomCable[]>> {
      return axiosInstance.get(`/electricity/services/`).then(response => response.data);
    },
  });
}

export function useBuyElectricity(cb?: (() => void)[])
{
  const res = useMutation({
    mutationFn: (payload: BuyElecticity) => axiosInstance.post("/electricity/buy/", payload),
    onSuccess: function (data: AxiosResponse<any, any>) {
      console.log("buy electicity data", data);
      
      showNotification({
        title: "Operation Successful",
        message: data.data.message || "Electricity units purchased successfully!",
        color: "green",
      });
      cb && cb[1]();
      Cookies.set('transactionOne', data.data.data.amount)
      Cookies.set('transactionDate', data.data.data.created_on)
      Cookies.set('transactionTwo', data.data.data.meter_number)
      Cookies.set('transactionreference', data.data.data.reference)
    },
    onError: function (error: AxiosError) {
      console.log("buy electicity error", error);
      const errorData = error.response?.data as ErrorItem;
      showNotification({
        title: "An error occurred",
        message: errorData.error.message || "Error occurred while purchasing electricity units",
        color: "red",
      });
      cb && cb[0]();  
    },
    onSettled: function () {
      // cb && cb[0]();
      queryClient.invalidateQueries({ queryKey: ["electricity"] });
    },
  });
  return res;
}

export function useVerifyElectricity(cb?: (() => void)[])
{
  const res = useMutation({
    mutationFn: (payload: VerifyElectricity) => axiosInstance.post("/electricity/verify-meterno/", payload),
    onSuccess: function (data: AxiosResponse<any, any>) {
      showNotification({
        title: "Operation Successful",
        message: "meter_number verified successfully!",
        color: "green",
      });
      cb && cb[1]();
      
    },
    onError: function (error: AxiosError) {
      const errorData = error.response?.data as ErrorItem;
      showNotification({
        title: "An error occurred",
        message: errorData.error.message || "Couldn't verify meter_number",
        color: "red",
      });
      cb && cb[0]();
    },
    onSettled: function () {
      queryClient.invalidateQueries({ queryKey: ["electricity"] });
    },
  });
  return res;
}
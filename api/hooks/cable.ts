import { UseMutationResult, useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "..";
import axios, { AxiosError, AxiosResponse } from "axios";
import { showNotification } from "@mantine/notifications";
import { z } from "zod";
import { queryClient } from "@/app/providers";
import { ErrorItem } from "@/app/utils/interfaces";
import { TelecomCable } from "@/app/utils/interfaces";
import { useMemo } from "react";
import { BuyCable } from "@/app/utils/interfaces";
import { VerifyCable } from "@/app/utils/interfaces";
import Cookies from 'js-cookie'

export function useGetCableServices() {
  return useQuery({
    queryKey: ["cable"],
    queryFn: function (): Promise<AxiosResponse<TelecomCable[]>> {
      return axiosInstance.get(`/cable/services/`).then(response => response.data);
    },
  });
}

export function useGetCableID() {
  return useQuery({
    queryKey: ["cable"],
    queryFn: function (): Promise<TelecomCable[]> {
      return axiosInstance.get(`/cable/services/`).then(response => {
        const dataItems: TelecomCable[] = response.data.map((item: TelecomCable) => ({
          id: item.id,
          name: item.name,
        }));
        return dataItems;
      });
    },
  });
}

export function useCableOptions(id: number) {
  const { data: cable, isLoading } = useGetCableServices();
  const cableOptions = useMemo(
    function () {
      let selectedOperator = cable?.data.find(
        (operator) => operator.id === id
      );
      if (selectedOperator) {
        const mappedPlans = selectedOperator.plans.map((plan) => {
          return {
            label: `Buy ${plan.name} for ₦${plan.price}`,
            value: plan.id,
          };
        });
        return mappedPlans;
      } else {
        return null;
      }
    },
    [cable?.data]
  );

  return { cableOptions, isLoading };
}

export function useBuyCable(cb?: (() => void)[])
{
  const res = useMutation({
    mutationFn: (payload: BuyCable) => axiosInstance.post("/cable/buy/", payload),
    onSuccess: function (data: AxiosResponse<any, any>) {
      showNotification({
        title: "Operation Successful",
        message: data.data.message || "Cable Subscription purchased successfully!",
        color: "green",
      });
      Cookies.set('transactionOne', data.data.data.amount)
      Cookies.set('transactionDate', data.data.data.created_on)
      Cookies.set('transactionTwo', data.data.data.smartcard_number)
      Cookies.set('transactionreference', data.data.data.reference)
      cb && cb[1]();
    },
    onError: function (error: AxiosError) {
      const errorData = error.response?.data as ErrorItem;
      showNotification({
        title: "An error occurred",
        message: errorData.error.message || "Error occurred while purchasing cable subscription",
        color: "red",
      });
      cb && cb[0]();
    },
    onSettled: function () {
      // cb && cb[0]();
      queryClient.invalidateQueries({ queryKey: ["cable"] });
    },
  });
  return res;
}

export function useVerifyCable(cb?: (() => void)[])
{
  const res = useMutation({
    mutationFn: (payload: VerifyCable) => axiosInstance.post("/cable/verify-smartcard/", payload),
    onSuccess: function (data: AxiosResponse<any, any>) {
      showNotification({
        title: "Operation Successful",
        message: "smartcard_number verified successfully!",
        // data.data.message.customer  || 
        color: "green",
      });
      cb && cb[1]();
    },
    onError: function (error: AxiosError) {
      const errorData = error.response?.data as ErrorItem;
      showNotification({
        title: "An error occurred",
        message: "Couldn't verify smartcard number",
        color: "red",
      });
      cb && cb[0]();
    },
    onSettled: function () {
      queryClient.invalidateQueries({ queryKey: ["cable"] });
    },
  });
  return res;
}



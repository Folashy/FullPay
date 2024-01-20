import { UseMutationResult, useMutation, useQuery } from "@tanstack/react-query";
import { axiosInstance } from "..";
import axios, { AxiosError, AxiosResponse } from "axios";
import { showNotification } from "@mantine/notifications";
import { set, z } from "zod";
import { queryClient } from "@/app/providers";
import { ErrorItem } from "@/app/utils/interfaces";
import { TelecomDataFiltered,DataOptions, TelecomData } from "@/app/utils/interfaces";
import { useMemo } from "react";
import { BuyDataPlan } from "@/app/utils/interfaces";
import Cookies from 'js-cookie'

export function useGetDataServices() {
  return useQuery({
    queryKey: ["data"],
    queryFn: function (): Promise<AxiosResponse<TelecomData[]>> {
      return axiosInstance.get(`/data/services/`).then(response => response.data);
    },
  });
}

export function useGetDataID() {
  return useQuery({
    queryKey: ["data"],
    queryFn: function (): Promise<TelecomDataFiltered[]> {
      return axiosInstance.get(`/data/services/`).then(response => {
        console.log('response', response.data);
        
        const dataItems: TelecomDataFiltered[] = response.data.map((item: TelecomDataFiltered) => ({
          id: item.id,
          name: item.name,
        }));
        console.log('dataItems', dataItems);
        
        return dataItems;
      });
    },
  });
}


export function useDataOptions(id: number) {
  const { data: internet, isLoading } = useGetDataServices();
  const dataOptions = useMemo(
    function () {
      let selectedOperator = internet?.data?.find(
        (operator) => operator.id === id
      );
      if (selectedOperator) {
        const mappedPlans = selectedOperator.plans.map((plan:DataOptions) => {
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
    [internet?.data]
  );

  return { dataOptions, isLoading };
}

export function useBuyData(cb?: (() => void)[])
{
  return useMutation({
    mutationFn: (payload: BuyDataPlan) => axiosInstance.post("/data/buy/", payload),
    onSuccess: function (data: AxiosResponse<any, any>) {
      showNotification({
        title: "Operation Successful",
        message: data.data.message || "Data purchased successfully!",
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
        message: errorData.error.message || "Error occurred while purchasing data",
        color: "red",
      });
      cb && cb[0]();
    },
    onSettled: function () {
      // cb && cb[0]();
      queryClient.invalidateQueries({ queryKey: ["data"] });
    },
  });
}
















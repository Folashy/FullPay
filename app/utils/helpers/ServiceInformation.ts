export function serviceNumbeWord(serviceName:string){
   return serviceName === "airtime" ? "phone number" : serviceName === "tv" ? "smart card/e wallet number" : serviceName === "data" ? "phone number" : serviceName === "electricity" ? "Meter Number" : ""
}

export function serviceWord(serviceName:any){
   return serviceName === "airtime" ? "Airtime" : serviceName === "tv" ? "Cable Subscription" : serviceName === "data" ? "Data Subscription" : serviceName === "electricity" ? "Electricity Bill" : ""
}

export function serviceAmount (serviceName:any){
    return serviceName === "airtime" ? serviceName.amount : serviceName === "electricity" ? serviceName.amount : ""
}

export function serviceNumber (serviceInfo:any, serviceName:string){
    return serviceName === "airtime" ? serviceInfo.phone : serviceName === "tv" ? serviceInfo.smartcard_number : serviceName === "data" ? serviceInfo.phone : serviceName === "electricity" ? serviceInfo.meter_no : ""
}
export function serviceDetails (serviceName: string){
return serviceName ="airtime" ? 'Amount' : serviceName ="tv" ? "Bouquet" : serviceName ="Data" ? "Data" : serviceName ="electricity" ? "electricity" : ""
}

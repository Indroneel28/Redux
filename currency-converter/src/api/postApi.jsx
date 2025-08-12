import axios from "axios";


const api= axios.create({
    baseURL: "ExchangeRate_API URL",
});

//Get Request
export const currencyConverter= (fromCurrency,toCurrency,amount) => {
    return api.get(`/pair/${fromCurrency}/${toCurrency}/${amount}`);
}
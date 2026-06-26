import { ref } from 'vue'

const exchangeRates = {
  SAR: { IQD: 320, USD: 0.27 },
  IQD: { SAR: 1/320, USD: 0.27/320 },
  USD: { SAR: 1/0.27, IQD: 320/0.27 }
}

const currentCurrency = ref(localStorage.getItem('currency') || 'SAR')

export function useCurrency() {
  function formatAmount(amount, currency) {
    const c = currency || currentCurrency.value
    if (c === 'IQD' && amount >= 1000000) {
      return (amount / 1000000).toFixed(1) + 'M'
    }
    return amount.toLocaleString()
  }

  function convertAmount(amount, toCurrency) {
    const base = amount
    if (toCurrency === 'SAR') return base
    if (toCurrency === 'IQD') return base * exchangeRates.SAR.IQD
    if (toCurrency === 'USD') return base * exchangeRates.SAR.USD
    return base
  }

  function getSymbol(currency) {
    const c = currency || currentCurrency.value
    if (c === 'IQD') return 'د.ع'
    if (c === 'USD') return '$'
    return 'ر.س'
  }

  function setCurrency(currency) {
    currentCurrency.value = currency
    localStorage.setItem('currency', currency)
  }

  return {
    currentCurrency,
    exchangeRates,
    formatAmount,
    convertAmount,
    getSymbol,
    setCurrency
  }
}

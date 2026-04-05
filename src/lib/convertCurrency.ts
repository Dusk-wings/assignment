export const convertCurrency = (amount: number, format?: string) => {
    if (!format) format = "INR";

    let currencyCode = "";
    let conversionRate = 0;
    switch (format) {
        case "INR":
            currencyCode = "en-IN";
            conversionRate = 1;
            break;
        case "USD":
            currencyCode = "en-US";
            conversionRate = 92.74;
            break;
        case "EUR":
            currencyCode = "de-DE";
            conversionRate = 107.28;
            break;
        case "GBP":
            currencyCode = "en-GB";
            conversionRate = 122.94;
            break;
        case "JPY":
            currencyCode = "ja-JP";
            conversionRate = 0.58;
            break;
        case "CNY":
            currencyCode = "zh-CN";
            conversionRate = 13.53;
            break;
        case "AUD":
            currencyCode = "en-AU";
            conversionRate = 64.24;
            break;
        case "CAD":
            currencyCode = "en-CA";
            conversionRate = 66.79;
            break;
        default:
            currencyCode = "en-IN";
            break;
    }

    const convertedAmount = amount / conversionRate;

    return new Intl.NumberFormat(currencyCode, {
        style: "currency",
        currency: format,
        // minimumFractionDigits: 0,
    }).format(convertedAmount);
};
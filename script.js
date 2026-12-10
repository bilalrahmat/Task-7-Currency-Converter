
const amountInput = document.getElementById("amount");
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");

const convertBtn = document.getElementById("convertBtn");
const swapBtn = document.getElementById("swapBtn");

const result = document.getElementById("result");
const rateText = document.getElementById("rate");
const message = document.getElementById("message");
const updateTime = document.getElementById("updateTime");

async function convertCurrency() {
    const amount = Number(amountInput.value);
    const from = fromCurrency.value;
    const to = toCurrency.value;

    message.textContent = "";
    updateTime.textContent = "";

    if (!Number.isFinite(amount) || amount <= 0) {
        message.textContent = "Please enter a valid amount.";
        return;
    }

    convertBtn.disabled = true;
    convertBtn.textContent = "Converting...";

    try {
        const apiURL =
            `https://open.er-api.com/v6/latest/${from}`;

        const response = await fetch(apiURL);

        if (!response.ok) {
            throw new Error("Unable to connect to the API.");
        }

        const data = await response.json();

        if (data.result !== "success" || !data.rates[to]) {
            throw new Error("Exchange rate is unavailable.");
        }

        const exchangeRate = data.rates[to];
        const convertedAmount = amount * exchangeRate;

        result.textContent =
            `${convertedAmount.toLocaleString("en-US", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            })} ${to}`;

        rateText.textContent =
            `1 ${from} = ${exchangeRate.toFixed(4)} ${to}`;

        updateTime.textContent =
            `Rate data updated: ${data.time_last_update_utc}`;

    } catch (error) {
        message.textContent =
            "Something went wrong. Please try again.";

        result.textContent = "Conversion unavailable";
        rateText.textContent = "";
        console.error(error);

    } finally {
        convertBtn.disabled = false;
        convertBtn.textContent = "Convert Currency";
    }
}

// Convert button
convertBtn.addEventListener("click", convertCurrency);

// Swap currencies
swapBtn.addEventListener("click", () => {
    const temporary = fromCurrency.value;

    fromCurrency.value = toCurrency.value;
    toCurrency.value = temporary;

    convertCurrency();
});

// Initial conversion
convertCurrency();

const type = document.getElementById("type");
const from = document.getElementById("from");
const to = document.getElementById("to");
const result = document.getElementById("result");

const options = {
    currency: ["MAD", "EUR", "USD", "GBP", "JPY", "CAD", "AUD", "CHF", "CNY", "INR", "BRL", "ZAR", "RUB", "KRW", "MXN", "ARS", "TRY", "EGP", "SAR", "AED"],
    temperature: ["C", "F"],
    length: ["m", "km", "cm"]
};

const flags = {
    MAD: "🇲🇦",
    EUR: "🇪🇺",
    USD: "🇺🇸",
    GBP: "🇬🇧",
    JPY: "🇯🇵",
    CAD: "🇨🇦",
    AUD: "🇦🇺",
    CHF: "🇨🇭",
    CNY: "🇨🇳",
    INR: "🇮🇳",
    BRL: "🇧🇷",
    ZAR: "🇿🇦",
    RUB: "🇷🇺",
    KRW: "🇰🇷",
    MXN: "🇲🇽",
    ARS: "🇦🇷",
    TRY: "🇹🇷",
    EGP: "🇪🇬",
    SAR: "🇸🇦",
    AED: "🇦🇪"
};

function loadOptions() {
    from.innerHTML = "";
    to.innerHTML = "";
    options[type.value].forEach(o => {
        const flag = flags[o] || "";
        from.innerHTML += `<option value="${o}">${flag} ${o}</option>`;
        to.innerHTML += `<option value="${o}">${flag} ${o}</option>`;
    });
}

type.addEventListener("change", loadOptions);
loadOptions();

function convert() {
    const value = parseFloat(document.getElementById("value").value);
    let res = value;

    if (type.value === "temperature") {
        if (from.value === "C" && to.value === "F") res = value * 9/5 + 32;
        if (from.value === "F" && to.value === "C") res = (value - 32) * 5/9;
    }

    if (type.value === "length") {
        if (from.value === "m" && to.value === "km") res = value / 1000;
        if (from.value === "km" && to.value === "m") res = value * 1000;
        if (from.value === "cm" && to.value === "m") res = value / 100;
    }

    if (type.value === "currency") {
        const rates = { 
            MAD: 1, 
            EUR: 0.093, 
            USD: 0.10, 
            GBP: 0.078, 
            JPY: 14.5, 
            CAD: 0.13, 
            AUD: 0.14, 
            CHF: 0.088, 
            CNY: 0.68, 
            INR: 8.2, 
            BRL: 0.52, 
            ZAR: 1.8, 
            RUB: 8.5, 
            KRW: 130, 
            MXN: 2.0, 
            ARS: 27, 
            TRY: 3.2, 
            EGP: 3.1, 
            SAR: 0.37, 
            AED: 0.37 
        };
        res = value * (rates[to.value] / rates[from.value]);
    }

    result.innerText = `Résultat : ${res.toFixed(2)}`;
}

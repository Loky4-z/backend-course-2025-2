const date = "202408";
const time_period = "m";

const u = new URL(
    "/NBUStatService/v1/statdirectory/banksincexp",
    "https://bank.gov.ua/",
);

u.searchParams.append("date", date);
u.searchParams.append("period", time_period);
u.searchParams.append("json", true);
console.log(u.toString());

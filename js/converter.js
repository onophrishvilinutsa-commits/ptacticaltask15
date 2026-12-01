const celsiusText = prompt('ტემპერატურა ცელსიუსში:');

console.log("შეყვანილი:", celsiusText, typeof celsiusText);

const celsius = Number(celsiusText);

console.log("რიცხვად:", celsius, typeof celsius);

const fahrenheit = celsius * 9 / 5 + 32;
const kelvin = celsius + 273.15;
console.log("ფარენჰეიტი:", fahrenheit);
console.log("კელვინი:", kelvin);

console.log(celsius, "°C =", fahrenheit, "°F =", kelvin, "°K");
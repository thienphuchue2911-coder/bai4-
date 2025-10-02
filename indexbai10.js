let value = Number(prompt("Nhập giá trị nhiệt độ:"));
let unit = prompt("Nhập đơn vị (celsius/fahrenheit):");
let result;

switch (unit) {
    case "celsius":
        if (value > -273) {
            result = `${(value * 9 / 5) + 32} Fahrenheit`;
        } else {
            result = "Giá trị Celsius không hợp lệ";
        }
        break;
    case "fahrenheit":
        if (value > -459) {
            result = `${((value - 32) * 5 / 9)} Celsius`;
        } else {
            result = "Giá trị Fahrenheit không hợp lệ";
        }
        break;
    default:
        result = "Đơn vị không hợp lệ";
}
console.log(result);
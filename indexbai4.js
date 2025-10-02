let a = Number(prompt("Nhập số thứ nhất:"));
let b = Number(prompt("Nhập số thứ hai:"));
let op = prompt("Nhập toán tử (+, -, *, /):");
let result;

switch (op) {
    case '+':
        result = a + b;
        break;
    case '-':
        result = a - b;
        break;
    case '*':
        result = a * b;
        break;
    case '/':
        if (b !== 0) result = a / b;
        else result = "Không chia được cho 0";
        break;
    default:
        result = "Toán tử không hợp lệ";
}
console.log(result);
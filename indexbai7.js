let temp = Number(prompt("Nhập nhiệt độ:"));
let isRaining = prompt("Có mưa không? (đi/không):") === "đi";
if (isRaining) {
    console.log("Ở nhà");
} else {
    if (temp > 25) {
        console.log("Đi chơi ngoài");
    } else {
        console.log("Hoạt động khác");
    }
}
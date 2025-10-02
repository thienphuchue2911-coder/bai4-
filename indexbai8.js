let day = Number(prompt("Nhập số ngày (1-7):"));
switch (day) {
    case 1:
        console.log("Thứ Hai đi chơi với bạn"); break;
    case 2:
        console.log("Thứ Ba đi tập dục"); break;
    case 3:
        console.log("Thứ Tư đi làm việc"); break;
    case 4:
        console.log("Thứ Năm nhà dọn"); break;
    case 5:
        console.log("Thứ Sáu qua nhà với ông già"); break;
    case 6:
    case 7:
        console.log("Nghỉ ngơi đi bộ với bạn thân"); break;
    default:
        console.log("Giá trị không hợp lệ");
}
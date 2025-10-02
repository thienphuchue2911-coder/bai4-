let score = Number(prompt("Nhập điểm (0-100):"));
if (score >= 90 && score <= 100) {
    console.log("Học Giỏi");
} else if (score >= 70 && score < 90) {
    console.log("Học Khá");
} else if (score >= 50 && score < 70) {
    console.log("Học Trung bình");
} else if (score >= 0 && score < 50) {
    console.log("Học ngu");
} else {
    console.log("Điểm không hợp lệ");
}
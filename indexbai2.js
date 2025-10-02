let age = prompt("Nhập tuổi:");
if (age < 17) {
    console.log("trẻ em");
} else if (age >= 18 && age <= 44) {
    console.log("anh/chị");
} else if (age >= 45 && age <= 59) {
    console.log("Tuổi trung niên");
} else if (age >= 60 && age <= 74) {
    console.log("Người có tuổi");
} else if (age >= 75 && age <= 90) {
    console.log("Già");
} else {
    console.log("Tuổi không hợp lệ");
}
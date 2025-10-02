let age = Number(prompt("Nhập tuổi:"));
let role = prompt("Nhập vai trò (admin/user/guest):");
if (role === "admin" || (role === "user" && age >= 18)) {
    console.log("Được truy cập");
} else {
    console.log("Không được truy cập");
}
let students = ["Quý", "Nam", "Lan", "Hùng", "Nam"];

let studentsReverse = students.reverse();
console.log(`Mảng sau khi đảo ngược là: ${studentsReverse}`);
// Phương thức này không làm thay đổi mảng gốc

let findLan = 0;
for (let i = 0 ; i <= studentsReverse.length ; i++) {
    if (studentsReverse[i] == "Lan") {
        findLan = 1
        break;
    }
}
if(findLan = 1){
    console.log(`Tên Lan tồn tại trong mảng`);
} else {
    console.log(`Tên Lan không tồn tại trong mảng`);
}

let findIndex = 0;
let j = 0;
for ( j = 0 ; j <= students.length ; j++) {
    if ( students[j] === "Nam"){
        findIndex = 1;
        break;
    }
}
if(findIndex = 1) {
    console.log(`Vị trí của Nam đầu tiên trong mảng là ${j}`);
}

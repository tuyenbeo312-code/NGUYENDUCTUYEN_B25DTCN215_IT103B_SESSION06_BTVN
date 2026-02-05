let money = [100, 200, 300, 400];

console.log(`Giá trị của từng phần tử`);
for (const value of money) {
  console.log(`${value}`);
}

console.log(`Vị trí (index) của từng phần tử`);
for (const index in money) {
  console.log(`${index}`);
}
let sum = 0;
for ( let i = 0; i < money.length ; i++ ){
    if( i % 2 == 0) {
        sum += money[i];
    }
}
console.log(` Tổng các phần tử ở vị trí index chẵn là ${sum}`);

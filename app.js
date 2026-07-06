// 1-work

/*let num = prompt("Укажите число")

do {
    console.log(num);
    num--
    if (num == 0) {
        console.log("Поехали!");
    }
}while(num > 0)
*/

// 2-work updated


/*
for(let i = 1; i <= 10; i++) {
    let score = 5 * i
    console.log("5 * " + i + "=" + score);
    
}
*/


// 3-work

/*
let secret = 8;
let userNum;
do {
  userNum = prompt("введите число");
  if (userNum === null) {
    alert("Игра отменена.");
    break;
  }
  if (secret != userNum) {
    console.log("Неверно, попробуйте еще раз.");
  }
} while (secret != userNum);
if (secret == userNum) {
  document.write("<h1>Поздравляем! Вы угадали число!</h1>");
}*/


// 4-work  updated

/*
let Num = prompt("Введите число")
let num = 1
while (num < Num) {
  if (num % 2 == 0) {
      document.write("Привет мир!")
  }else {
      document.write("Пока, мир!")
  }
  num ++
}
*/

// 5-work


/*
let prm;
let score = 0;
do {
  prm = prompt("Введите число");
  if (prm == null) {
    break;
  } else if (prm == "") {
    break;
  } else {
    score += +prm;
  }
} while (prm);
alert("Общая сумма: " + score);
*/
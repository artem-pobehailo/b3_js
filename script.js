//1.Напиши всі можливі варіанти створення функцій.
//  () => {}
// let fun = function () {}
// function name(params) {

// }
// 2.Створи функцію, яка буде виводити кількість переданих їй аргументів
function arg(...params) {
  console.log(params.length);
}

arg(1, "e", 4);

// 3. Напиши функцію, яка приймає 2 числа і повертає :
// -1, якщо перше число менше, ніж друге;
// 1 - якщо перше число більше, ніж друге;
// 0 - якщо числа рівні.
function checkNumbers(a, b) {
  if (a < b) return -1;
  if (a > b) return 1;
  else return 0;
}

function compareNumbers(a, b) {
  return Math.sign(a - b);
}

// 4.Напиши функцію, яка обчислює факторіал переданого їй числа.
function numFac(num) {
  if (num === 0) return 1;
  let sum = 1;
  for (let i = 1; i <= num; i++) {
    sum *= i;
  }
  return sum;
}
function compareNumbers(a, b) {
  return Math.sign(a - b);
}

// 4.Напиши функцію, яка обчислює факторіал переданого їй числа.
function numFac(num) {
  let sum = 1;
  for (let i = 1; i <= num; i++) {
    sum *= i;
  }
  return sum;
}
// 5. Напиши функцію, яка приймає три окремі цифри і перетворює їх в одне число. Наприклад: цифри 1, 4, 9 перетворяться в число 149.

function numStr(a, b, c) {
  return Number(`${a}${b}${c}`);
}

// 6.Напиши функцію, яка приймає довжину і ширину прямокутника і обчислює його площу. Якщо в функцію передали 1 параметр, то вона обчислює площу квадрата.
function sumS(a, b = a) {
  return a * b;
}

// Норма

// 1.Напиши функцію, яка перевіряє, чи є передане їй число “досконалим числом”. Досконале число - це число, яке дорівнює сумі всіх своїх дільників.
function numD(params) {
  if (params < 1) return false;
  let sum = 0;
  for (let i = 1; i < params; i++) {
    if (params % i === 0) sum += i;
  }
  return sum === params;
}

// 2.Напиши функцію, яка приймає мінімальне і максимальне значення для діапазону, і виводить тільки ті числа з діапазону, які є досконалими. Використовуй написану раніше функцію, щоб дізнатися, чи є це число досконалим.

function printNumbers(min, max) {
  let perfectList = [];

  for (let i = min; i <= max; i++) {
    if (numD(i)) {
      perfectList.push(i);
    }
  }

  return perfectList;
}
console.log(printNumbers(1, 3000))
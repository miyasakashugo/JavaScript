let nickname = 'しゅうご';
let age = 28;
console.log('私のニックネームは' + nickname + 'です。年齢は' + age + '歳です。');

let languages = ['JavaScript', 'PHP', 'Ruby', 'Python', 'Go'];
console.log('私の好きな言語は' + languages[0] + 'です。次は' + languages[3] + 'を勉強してみたいです。');

let user = {
  name: 'John',
  age: 26,
  bloodType: 'A',
  favorite: 'card',
};
console.log(user.age);

let playerList = [
  {
    name: 'John',
    age: 26,
    favorites: ['Card Game', 'Basket Ball', 'Programming'],
  },
  {
    name: 'Bob',
    age: 33,
    favorites: ['Tinder', 'The Legend of Zelda'],
  },
  {
    name: 'Michael',
    age: 22,
    favorites: ['Football', 'Smash Bros.'],
  },
];
console.log(playerList[1].favorites[1]);

console.log((playerList[0].age + playerList[1].age + playerList[2].age) / 3);


function sayHello() {
  console.log('Hello');
}
sayHello();

sayHello = function () {
  console.log('World');
}
sayHello();

user.birthday = '2000-09-27';
console.log(user);

user.sayHello = function () {
  console.log('Hello!');
};
user.sayHello();


let calc = {
  add: function (x, y) {
    console.log(x + y);
  },
  subtract: function (x, y) {
    console.log(x - y);
  },
  multiply: function (x, y) {
    console.log(x * y);
  },
  divide: function (x, y) {
    console.log(x / y);
  }
};
calc.add(3, 4);
calc.subtract(15, 5);
calc.multiply(7, 7);
calc.divide(25, 5);

function remainder (x, y) {
  return x % y;
}
const x = 5;
const y = 3;

console.log(x + 'を' + y + 'で割った余りは' + remainder(x, y) + 'です。');


// function foo() {
//   let x = 1;
// }
// console.log(x);
// 関数の中でｘという変数を定義しているが、関数の中で定義された変数はその関数のスコープに属するため、スコープの外から参照することはできない。

let random = Math.floor(Math.random() * 10);
console.log(random);
//Math.random()→ 0〜1 未満の小数
//* 10→ 0〜9.999...
//Math.floor()→ 小数点を切り捨て→ 0〜9

setTimeout(function() {
  console.log('Hello World!');
}, 3000);

let num = 1;
if (num == 0) {
  console.log('num is 0');
} else if (num > 0){
  console.log('num is greater than 0');
} else if (num < 0){
  console.log('num is less than 0');
}

let numbers = [];
let sum = 0;
for (let i = 0; i < 100; i++) {
  console.log(i);
}

let mixed = [4, '2', 5, '8', '9', 0, 1];
for (let i = 0; i <  mixed.length; i++) {
  const value = mixed[i];
  if (value % 2 === 0 && typeof value === 'number') {
    console.log('even');
  } else if (value % 2 !== 0 && typeof value === 'number') {
    console.log('odd');
  } else {
    console.log('not number');
  }
}

//レングスは要素数
// let son = +prompt("son kiriting");
// let birlik = son % 10;
// let onlik = ((son - birlik) / 10) % 10;
// let yuzlik = (son - 10 * onlik - birlik) / 100;

// switch (birlik) {
//   case 0:
//     birlik = "";
//     break;
//   case 1:
//     birlik = "bir";
//     break;
//   case 2:
//     birlik = "ikki";
//     break;
//   case 3:
//     birlik = "uch";
//     break;
//   case 4:
//     birlik = "tort";
//     break;
//   case 5:
//     birlik = "besh";
//     break;
//   case 6:
//     birlik = "olti";
//     break;
//   case 7:
//     birlik = "yetti";
//     break;
//   case 8:
//     birlik = "sakkiz";
//     break;
//   case 9:
//     birlik = "toqqiz";
//     break;
// }
// switch (onlik) {
//   case 0:
//     onlik = "";
//     break;
//   case 1:
//     onlik = "on";
//     break;
//   case 2:
//     onlik = "yigirma";
//     break;
//   case 3:
//     onlik = "ottiz";
//     break;
//   case 4:
//     onlik = "qirq";
//     break;
//   case 5:
//     onlik = "ellik";
//     break;
//   case 6:
//     onlik = "oltmish";
//     break;
//   case 7:
//     onlik = "yetmish";
//     break;
//   case 8:
//     onlik = "sakson";
//     break;
//   case 9:
//     onlik = "toqson";
//     break;
// }
// switch (yuzlik) {
//   case 0:
//     yuzlik = "";
//     break;
//   case 1:
//     yuzlik = "bir yuz";
//     break;
//   case 2:
//     yuzlik = "ikki yuz";
//     break;
//   case 3:
//     yuzlik = "uch yuz";
//     break;
//   case 4:
//     yuzlik = "tort yuz";
//     break;
//   case 5:
//     yuzlik = "besh yuz";
//     break;
//   case 6:
//     yuzlik = "olti yuz";
//     break;
//   case 7:
//     yuzlik = "yetti yuz";
//     break;
//   case 8:
//     yuzlik = "sakkiz yuz";
//     break;
//   case 9:
//     yuzlik = "toqqiz yuz";
//     break;
// }
// console.log(yuzlik, onlik, birlik);

//==========================================================
let natija = 0;
for (let i = 1; i <= 10; i++) {
  if (i % 2 == 0) natija += i;
}
console.log(natija);

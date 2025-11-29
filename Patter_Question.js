// * * * * *
// * * * * *
// * * * * *
// * * * * *
// * * * * *

//  // number of row
//   var m=4;

//   // number of columm
//   var n =5

//   for(let i=1;i<m;i++){
//     for(let j=0;j<=n;j++){
//         process.stdout.write("*");
//     }
//     console.log(" ");
//     }

// * * * * *
// *       *
// *       *
// *       *
// * * * * *

// given

// let m=5;
// let n=5;

// for(let i=1;i<=m;i++){
//     for(let j=1;j<=n;j++){
//         if(i===1 || i===m|| j===1 || j===n  ) {
//             process.stdout.write("*")
//         }else{
//           process.stdout.write(" ")

//         }
//     }
//     console.log();
// }

// *
// * *
// * * *
// * * * *
// * * * * *

//  let m=5;

// for (let i = 1; i <=m; i++) {
//     for(let j=1;j<i;j++){
//         process.stdout.write("*");
//         process.stdout.write(" ")
//     }
//     console.log();

// }

// * * * * *
// * * * *
// * * *
// * *
// *

// let m=5;

//  for(let i=m;i>=1;--i){

//   for(let j=1;j<=i;j++){
//     process.stdout.write("*")
//     process.stdout.write(" ")

// }

//     console.log();

//  }

// * * * * *
//   * * * *
//     * * *
//       * *
//         *

// let m = 5;

// for (let i = m; i >= 1; --i) {
//   for (let j = 0; j < m - i; j++) {
//     process.stdout.write(" ");
//   }

//   for(let s=1;s<=i;s++){

//     process.stdout.write("*");
//   }
//   console.log();
// }

//  * * * *
//   * * *
//   * * *
//    * *
//     *
// let m = 5;

// for (let i = m; i >= 1; --i) {
//   for (let j = 0; j < m - i; j++) {
//     process.stdout.write(" ");
//   }

//   for(let s=1;s<=i;s++){

//     process.stdout.write("*");
//         process.stdout.write(" ");
//   }
//   console.log();
// }

//      *
//    * *
//  * * *
//* * * *

// let n=5;
// for(let i=n;i>=1;i--){
// for(let s=1;s<i;s++){
//    process.stdout.write(" ");
// }

// for(let j=1;j<=n-i;j++){
//   process.stdout.write("*");
// }
// console.log();

// }

//    *
//   * *
//  * * *
// * * * *

//    let n=5;
// for(let i=n;i>=1;i--){
// for(let s=1;s<i;s++){
//    process.stdout.write(" ");
// }

// for(let j=1;j<=n-i;j++){
//   process.stdout.write("*");
//    process.stdout.write(" ");
// }
// console.log();

// }

// 1
// 1 2
// 1 2 3
// 1 2 3 4
// 1 2 3 4 5

// let n=5

// for(let i=1;i<=n;i++){
//   for(let j=1;j<=i;j++){
//     process.stdout.write(j.toString()+  " ");
//   }
//   console.log();

// }

//  let n=5
//     for(let i=n;i>=1;i--){
//       for(let j=1;j<=i;j++){
//         process.stdout.write(j.toString()+  " ");
//         process.stdout.write(  " ");
//       }
//       console.log();

//     }

// 1
// 2 3
// 4 5 6
// 7 8 9 10
// 11 12 13 14 15

// let n=5
// let number=1
// for(let i=1;i<=n;i++){
//   for(let j=1;j<=i;j++){
//     process.stdout.write(number+ " ")
//     number++
//   }
//   console.log();

// }

// 1
// 0 1
// 1 0 1
// 0 1 0 1
// 1 0 1 0 1

// let n=5;
// for(let i=1;i<=n;i++){
//   for(let j=1;j<=i;j++){
//     let sum = i+j
//     if(sum % 2){
//       process.stdout.write("0 "+" ")
//     }else{
//       process.stdout.write("1 "+" ")
//     }

//   }
//   console.log();

// }

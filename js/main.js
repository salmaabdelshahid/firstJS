//1- Write a program that allow to user enter number then printit


// var num1 = Number(window.prompt('enter a number'));
// function one (num) { 
//     window.alert('the number is ' + num);
// }
// one (num1);







/*
2- Write a program that take number from user then print yes if that number can divide by 3
and 4 otherwise print no
*/


// num1 = Number(window.prompt('enter a number'));
// function second(num){
//     if(num%3 === 0 && num%4 === 0){
//         window.alert('yes');
//     }
//     else{
//         window.alert('no');
//     }
// }
// second(num1);








//3- Write a program that allows the user to insert 2 integers then print the max


// num1 = Number(window.prompt('enter first number'));
// var num2 =  Number(window.prompt('enter second number'));
// function three (num1 , num2){
//     if(num1 > num2){
//         window.alert('the max number is '+ num1);
//     }
//     else {
//         window.alert('the max number is '+ num2);
//     }
// }
// three (num1, num2);







/*
4- Write a program that allows the user to insert an integer then print negative if it is
negative number otherwise print positive.
*/

// num1 = Number(window.prompt('enter a number'));

// function four (num1){
//     if(num1 > 0){
//         window.alert('positive');
//     }
//     else if(num1 < 0){
//         window.alert('negative');
//     }
//     else{
//         window.alert("it's a zero");
//     }
// }
// four (num1);








/*
5- Write a program that take 3 integers from user then print the max element
and the min element.
*/

// num1 = Number(window.prompt('enter first number'));
// num2 =  Number(window.prompt('enter second number'));
// var num3 =  Number(window.prompt('enter third number'));
// function five (num1, num2, num3) {
//     if (num1 >= num2 && num1 >=num3){
//          window.alert('the max number is '+ num1);
//          if(num2>= num3){
//             window.alert('the min number is '+ num3);
//          }
//          else{
//             window.alert('the min number is '+ num2);
//          }
//     }
//     else if (num2 >= num1 && num2 >=num3){
//          window.alert('the max number is '+ num2);
//          if(num1>= num3){
//             window.alert('the min number is '+ num3);
//          }
//          else{
//             window.alert('the min number is '+ num1);
//          }
//     }
//     else{
//         window.alert('the max number is '+ num3);
//         if(num1>= num2){
//             window.alert('the min number is '+ num2);
//          }
//          else{
//             window.alert('the min number is '+ num1);
//          }
//     }
//   }
//   five(num1, num2, num3);








/*
6- Write a program that allows the user to insert integer number then
check If a number is oven or odd
*/

// num1 = Number(window.prompt('enter a number'));
// function six (num){
//     if(num%2 === 0 ){
//         window.alert('even');
//     }
//     else{
//         window.alert('odd');
//     }
// }
// six(num1);









/*
8- Write a program that take character from user then if it is vowel chars (a,e,I,o,u)
then print vowel otherwise print consonant
*/

// var arr= ['a', 'e', 'i', 'o' , 'u'];
// var char = window.prompt('enter a character');
// function eight(char){
//     for(var i=0; i< arr.length; i++){
//         if(char === arr[i]){
//             window.alert('vowel');
//             return;
//         }
//     }
//     window.alert('consonant');
    
// }
// eight(char);








/*
9-  Write a program that allows user to insert integer then print all numbers between 1 to
that’s number
*/


// num1 = Number(window.prompt('enter a number'));
// var cartoona=[];
// counter=0;
// function nine(num){
//     if (num >=1){
//         for (var i=1; i<=num; i++){
//             cartoona[i-1]= i;
//         }
//         window.alert(cartoona);
//     }
//     else{
//         for(var i =num ; i<=1; i++){
//             cartoona[counter]= i;
//             counter++;
//         }
//         window.alert(cartoona);
//     }
// }
// nine(num1);











/*
10- Write a program that allows userto insert integerthen print a multiplication table up to 12.
*/

// num1 = Number(window.prompt('enter a number'));
// var cartoona=[];
// function ten(num){
//     for(var i=0; i<12; i++){
//         cartoona[i]= (i+1)* num;
//     }
//     window.alert(cartoona);
// }
// ten(num1);










/*
11- Write a program that allows to user to insert number then print all even numbers
between 1 to this number
*/

// num1 = Number(window.prompt('enter a number'));
// var cartoona=[];
// counter=0;
// function eleven (num) {
//     for(var i=2; i<=num ; i+=2){
//         cartoona[counter]= i;
//         counter++;
//     }
//     window.alert(cartoona);
// }
// eleven(num1);







/*
12- Write a program that take two integers then print the power
*/

// num1 = Number(window.prompt('enter first number'));
// num2 = Number(window.prompt('enter second number'));
// var result;
// function twelve (num1, num2) { 
//     result = num1 ** num2;
//     window.alert(result);
// }
// twelve(num1, num2);








/*
12- Write a program to enter marks of five subjects and calculate total, average and
percentage.
*/


// var num1 = Number(window.prompt('enter mark of first subject'));
// var num2 = Number(window.prompt('enter mark of second subject'));
// var num3 = Number(window.prompt('enter mark of thied subject'));
// var num4 = Number(window.prompt('enter mark of fourth subject'));
// var num5 = Number(window.prompt('enter mark of fifth subject'));

// function total(num1, num2, num3, num4, num5){
//     return num1+num2+ num3+ num4+ num5;
// }
// function average(num1, num2, num3, num4, num5){
//     var ave = total(num1, num2, num3, num4, num5)/5
//     return ave ;
// }
// function percentage(num1, num2, num3, num4, num5){
//     var per = (total(num1, num2, num3, num4, num5) / 500) * 100;
//     return per;
// }
// window.alert(`total marks : ${total(num1, num2, num3, num4, num5) }
// averge marks : ${average(num1, num2, num3, num4, num5) }
// percentage : ${percentage(num1, num2, num3, num4, num5) } %` );







/*
13-Write a program to input month number and print number of days in that
month.
*/

// num1 = Number(window.prompt('enter a number of month'));
// function thirteen(num){
//     if(num === 4 || num===6 || num===9 || num===11){
//         window.alert(30);
//     }
//     else if(num === 2){
//         window.alert(28);
//     }
//     else{
//         window.alert(31);
//     }
// }
// thirteen(num1);








/*
14- Write a program to input marks of five subjects
Physics, Chemistry, Biology, Mathematics and Computer
, Find percentage and grade
*/


// var num1 = Number(window.prompt('enter mark of Physics'));
// var num2 = Number(window.prompt('enter mark of Chemistry'));
// var num3 = Number(window.prompt('enter mark of Biology'));
// var num4 = Number(window.prompt('enter mark of Mathematics'));
// var num5 = Number(window.prompt('enter mark of Computer'));

// function percentage(num1, num2, num3, num4, num5){
//     var per = (total(num1, num2, num3, num4, num5) / 500) * 100;
//     return per;
// }

// function grad (num) {
//     if (num >= 90){
//         return 'A';
//     }
//     else if (num >= 80){
//         return 'B';
//     }
//     else if (num >= 70){
//         return 'C';
//     }
//     else if (num >= 50){
//         return 'D';
//     }
//     else {
//         return 'F';
//     }
// }

// var per = percentage(num1, num2, num3, num4, num5);
// grad(per);
// window.alert('you percentage is :'+ per+ "% and your grad is "+ grad(per));









//15- Write a program to print total number of days in month


// num1 = Number(window.prompt('enter a number of month'));
// function fifteen(num) {
//     switch(true){
//         case (num === 4 || num===6 || num===9 || num===11) :
//         window.alert(30);
//         break;
//         case(num === 2) :
//         window.alert(28);
//         break;
//         default :
//         window.alert(31);
//     }
// }
// fifteen(num1);






//16- Write a program to check whether an alphabet is vowel or consonant


// var arr= ['a', 'e', 'i', 'o' , 'u'];
// var char = window.prompt('enter a character');
// function sixteen(char){
//     for(var i=0; i< arr.length; i++){
//         switch(true){
//             case (char === arr[i]):
//                 window.alert('vowel');
//                 return;
//         }
//     }
//     window.alert('consonant');
    
// }

// sixteen(char);










//17- Write a program to find maximum between two numbers

// num1 = Number(window.prompt('enter first number'));
// num2 = Number(window.prompt('enter second number'));
// function seventeen(num1, num2){
    
//         switch(true){
//             case (num1 >=num2 ):
//                 window.alert(num1);
//                 break;
//             default:
//                 window.alert(num2);    
        
//     }
// }
// seventeen(num1, num2);










//18- Write a program to check whether a number is even or odd

// num1 = Number(window.prompt('enter a number'));
// function eighteen(num) {
//     switch(true){
//         case (num % 2 ===0) :
//         window.alert('even');
//         break;
        
//         default :
//         window.alert('odd');
//     }
// }
// eighteen(num1);












//19- Write a program to check whether a number is positive or negative or zero

// num1 = Number(window.prompt('enter a number'));
// function nineteen(num) {
//     switch(true){
//         case (num>0) :
//         window.alert('positive');
//         break;
//         case (num<0) :
//         window.alert('negative');
//         break;
//         default :
//         window.alert('zero');
//     }
// }
// nineteen(num1);


//  let a = Number(prompt("son kiritin"));

//  if(a % 2 == 0){
//      console.log("juft son")
//  }else{
//      console.log("toq son")
//  }

//  let ball = Number(prompt("balingizni kiritin: "))


//  if(ball >= 86){
//      console.log("Sizning balingiz 5");
//  }
//  else if(ball >= 71 && ball <= 85){
//      console.log("Sizning balingiz 4");

//  }
//  else if (ball >= 56 && ball <= 70){
//      console.log("Sizning balingiz 3");

//  }
//  else{
//      console.log("Sizning balingiz 2")
//  }


//  let number = +prompt("son kiritin")

//  if (number >= 1 && number <= 100){
//      console.log("oraliqda")
//  }else{
//      console.log("tashqarida")
//  }

//  if(number < 1 || number > 100){
//      console.log("tashqarida");
    
//  }else{
//      console.log("oraliqda")
//  }

//  console.log(5 == "5");
//  console.log(5 === "5");


// let num = +prompt("son kiritin")

// let result = num % 2 === 0 ? "juft" : "Toq"

// console.log(result)

// console.log("5" - 1);   // 4
// console.log("5" * 2);   // 10
// console.log("5" + 1);   // "51"  (!)


// let day = Number(prompt("xafta kuni raqami "))

// switch (day) {
//     case 1:
//         console.log("Yakshanba")
//         break;
//     case 2:
//         console.log("Dushanba")
//         break 
//     case 3:
//         console.log("seshanba")
//         break
//     case 4:
//         console.log("chorshanba")
//         break
//     case 5:
//         console.log("payshanba")
//         break
//     case 6:
//         console.log("Juma")
//         break
//     case 7:
//         console.log("Shanba")
//         break        
//     default:
//         console.log("bunday xafta kuni mavjud emas")
//         break;
// }


// switch (day) {
//     case 6:
//     case 7:
//         console.log("Dam olish kuni");
//         break;
//     default:
//         console.log("Ish kuni");
// }




// let a = Number(prompt("son"));

//////////////////////////////////////////////////
// if (a > 5) { console.log("5 dan katta"); }
// if (a > 8) { console.log("8 dan katta"); }

// /////////////////////////////////////////////////
// if (a > 5) {
//     console.log("5 dan katta");
// } else if (a > 8) {
//     console.log("8 dan katta");   
// }

// let a = Number(prompt("son"))

// switch (a) {
//     case 5:
        
//         break;

//     default:
//         break;
// }





// let mevalar = ["olma", "anor", "uzum"];

// console.log(mevalar[0]);
// console.log(mevalar.length);
// mevalar.push("banan");
// console.log(mevalar);


// mevalar.push("banan")

// mevalar.unshift("nok")

// mevalar.pop()

// console.log(mevalar)




// function hello(ism){
//     console.log("hello", ism);
    
// }

// hello("alex");


// function plus(a, b){
//     let result = a + b
//     return result
// }

// let func = plus(2, 5)
// console.log(`natija ${func}`);



// function ball(score){
//     if(score >= 86){
//         return 5
//     }else if(score >= 71){
//         return 4
//     }else if (score >= 56){
//         return 3
//     }else {
//         return 2
//     } 
// }

// let result1 = ball(72)
// let result2 = ball(12)
// let result3 = ball(52)
// let result4 = ball(92)

// console.log(`Sizning baxoyingiz ${result1}`);
// console.log(`Sizning baxoyingiz ${result2}`);
// console.log(`Sizning baxoyingiz ${result3}`);
// console.log(`Sizning baxoyingiz ${result4}`);





// const func = function(a, b){
//     return a + b
// }


// console.log(func(22, 2));





// const arrow = (a, b) => a + b

// console.log(arrow(25, 1));


// const add = (s, d) =>{
//     if (s % 2 === 0){
//         return s + d

//     }else {
//         return s * d
//     }
// }

// console.log(add(12, 2));
// console.log(add(13, 2));

// Masala 1
// const arr = [1,2,3]
// arr.push(4,5)

// console.log(arr.length);
// javobi 5


// Masala 2
// const arr = [10,20,30];
// const x = arr.pop();

// console.log(x);
// console.log(arr);

// x - sugurib olingan elementga yani oxirgisiga 
// arr esa [10,20] ga teng


// Masala 3
// const arr = ['b', 'c'];
// arr.unshift('a');
// arr.shift('a')
// console.log(arr)






// const fruits = ["olma", "anor", "uzum"];
// console.log(fruits.toString());
// // "olma,anor,uzum"



// const a = ["olma", "anor"];
// const b = ["anor", "uzum"];

// console.log(a.concat(b));
// // ["olma", "anor", "anor", "uzum"]



// const fruits = ["olma", "anor", "uzum", "nok"];

// const removed = fruits.splice(1, 2);

// console.log(removed); // ["anor", "uzum"]
// console.log(fruits);  // ["olma", "nok"]


// const nested = ["olma", ["anor", "uzum"], "nok"];

// console.log(nested.flat(Infinity));
// // ["olma", "anor", "uzum", "nok"]




const fruits = ["olma", "anor", "uzum", "anor"];

// console.log(fruits.indexOf("anor"));  // 1
// console.log(fruits.indexOf("nok"));   // -1 (topilmadi)

console.log(fruits.indexOf("anor"));      // 1 (birinchisi)
console.log(fruits.lastIndexOf("anor"));
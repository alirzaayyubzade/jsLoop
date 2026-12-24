
// let eded = Math.random();
// eded = (Math.ceil(eded * 10));



// let menimTexminim = prompt('Ededi daxil et');
// let cehdSay = 1;


// while (menimTexminim != eded) {
//     menimTexminim = prompt('Ededi birde daxil et');
//     cehdSay++;
// }


// console.log(`ehsen ${cehdSay} defeye tapdin`);

// switch (cehdSay) {

//     case 1:
//         console.log('1000 sendedi');
//         break;
//     case 2:
//     case 3:
//     case 4:
//     case 5:
//         console.log('750 Allah xeyir versin');
//         break;
//     case 6:
//     case 7:
//     case 8:
//     case 9:
//         console.log('250 Bunada Shukur');
//         break;
//     default:
//         console.log('250 ver bura get eve');
//         break;
// }


// const n = +prompt('ededi daxil edek');

// let sum = 0;

// for (let i = 1; i <= n; i++) {

//     sum = sum + i;
// }

// console.log(sum);



// let starBox = "";
// let star = "*"
// let n = 4

// for (let i = 0; i < n; i++) {

//     starBox = starBox + star;
//     console.log(starBox);
// }


// let n = +prompt('ededi daxil edin');
// let fact = 1;


// for (i = 1; i <= n; i++) {

//     fact *= i;
// }

// console.log(fact);

let n = 4;
let starBox = " ";

for (let i = 0; i < n; n--) {
    for (j = 0; j <= n - 1; j++) {
        starBox += '*';
    }
    console.log(starBox);
    starBox = ' ';
}





// let direction = prompt('istiqameti deyin');

// if (direction === 'up' || direction === 'right' || direction === 'down' || direction === 'left') {
//     switch (direction) {
//         case 'up':
//             console.log('yuxari');
//             break;
//         case 'right':
//             console.log('saga');
//             break;
//         case 'down':
//             console.log('ashagi');
//             break;
//         case 'left':
//             console.log('sola');
//             break;
//         default:
//             console.log('terpenme yerinden');
//     }


// } else {
//     console.log('sehv acarsoz');
// }




// let ceki = +prompt('cekinizi daxil edin "kq-la"')
// let boy = +prompt('boyunuzu daxil edin "m-la"')


// if (boy > 0 && boy < 2.51) {

//     const BMI = ceki / boy ** 2;

//     if (BMI < 18.5) {
//         console.log('ariqsan');
//     } else if (BMI < 25) {
//         console.log('normalsan');
//     } else if (BMI < 30) {
//         console.log('koksen');
//     } else {
//         console.log('obese');
//     }

// } else {
//     console.log('ele boyda adam yoxdu dunyada');
// }



// let userNum = +prompt('ededi daxil edin');

// if (userNum >= 10 && userNum < 100) {
//     while (userNum <= 100) {
//         userNum += 7;
//     }
//     console.log(userNum);
// } else {
//     console.log('ikireqemli eded olmalidir');
// }



// let n = +prompt('ededi daxil edin');

// while (n > 0) {
//     console.log('«I know how to use cycles»');
//     n--;
// }



// for (let i = 100; i < 1000; i += 10) {

//     console.log(i);
// }



// let i = 100;

// while (i < 1000) {
//     console.log(i);
//     i += 10
// }




// let sum = 0;


// for (let i = 11; i < 100; i += 2) {
//     sum += i;
// }
// console.log(sum);


// let i = 11;

// while (i < 100) {
//     sum += i;
//     i += 2;
// }

// console.log(sum);



// let eded = +prompt('reqem daxil edin');

// for (i = 100; i < 1000; i++) {

//     if (i % eded === 0) {
//         console.log(i);
//     }
// }





// let text = prompt('metni daxil edin');



// TASK ------ 8


// let i = text.length - 1;

// for (let i = text.length - 1; i >= 0; i--) {

//     console.log(text[i]);
// }


// TASK ------ 9


// let n = text.length - 1;

// for (let i = 0; i <= n; i++) {

//     if (text[i] === '.') {
//         console.log(i);
//     }
// }


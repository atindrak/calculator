const oneButton = document.querySelector(".one");
const twoButton = document.querySelector(".two");
const threeButton = document.querySelector(".three");
const fourButton = document.querySelector(".four");
const fiveButton = document.querySelector(".five");
const sixButton = document.querySelector(".six");
const sevenButton = document.querySelector(".seven");
const eightButton = document.querySelector(".eight");
const nineButton = document.querySelector(".nine");
const zeroButton = document.querySelector(".zero");
const plusButton = document.querySelector(".plus");
const diffButton = document.querySelector(".diff");
const mulButton = document.querySelector(".mul");
const diviButton = document.querySelector(".divi");
const eqlButton = document.querySelector(".eql");
const display = document.querySelector(".display");
const clear = document.querySelector(".clr");
const buttons = document.querySelectorAll(".opr");

function operate(op1,opertor,op2){
    switch(opertor){
        case '+':
            return op1+op2;
        break;
        case '-':
            return op1-op2;
        break;
        case 'x':
            return op1*op2;
        break;
        case '/':
            if(op2 === 0){
                return null;
            }
            return op1/op2;
        break;
    }
}

let op1,opr,op2;
oneButton.addEventListener("click",()=>{
    display.textContent += `${1}`;
});
twoButton.addEventListener("click",()=>{
    display.textContent += `${2}`;
});
threeButton.addEventListener("click",()=>{
    display.textContent += `${3}`;
});
fourButton.addEventListener("click",()=>{
    display.textContent += `${4}`;
});
fiveButton.addEventListener("click",()=>{
    display.textContent += `${5}`;
});
sixButton.addEventListener("click",()=>{
    display.textContent += `${6}`;
});
sevenButton.addEventListener("click",()=>{
    display.textContent += `${7}`;
});
eightButton.addEventListener("click",()=>{
    display.textContent += `${8}`;
});
nineButton.addEventListener("click",()=>{
    display.textContent += `${9}`;
});
zeroButton.addEventListener("click",()=>{
    display.textContent += `${0}`;
});


    buttons.forEach(button=>{
            button.addEventListener('click',()=>{
            buttons.forEach(btn => btn.disabled = true);
        });
    });
        
plusButton.addEventListener("click",()=>{
    display.textContent+='+';
});
diffButton.addEventListener("click",()=>{
    display.textContent+='-';
});
mulButton.addEventListener("click",()=>{
    display.textContent+='x';
});
diviButton.addEventListener("click",()=>{
    display.textContent+='/';
});


eqlButton.addEventListener("click",()=>{
    let str =  (display.textContent).split(/[+\-x/]/);
    let match = (display.textContent).match(/[+\-/x]/);
    let i=0;
    op1 = Number(str.at(0));
    opr = match[0];     
    op2 = Number(str.at(1));

    console.log(str.at(0)+" "+str.at(1)+" "+match[i]);

    let val = operate(op1,opr,op2);
    if(val === null){
        display.textContent = "";
        throw new Error('Can not divide with zero');
    }
    display.textContent=`${val}`;
    op1 = val;
    buttons.forEach(btn => {
        btn.disabled = false;
    });
})


clear.addEventListener("click",()=>{
    display.textContent="";
    console.log("u G*y");
    buttons.forEach(btn => {
        btn.disabled = false;
    });
});





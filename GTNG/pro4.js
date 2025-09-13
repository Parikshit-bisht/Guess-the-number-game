const numBox = document.getElementById('guessField');
const submit= document.getElementById('subt');
const resBox = document.getElementById('result');

submit.addEventListener('click',(p)=> {
    p.preventDefault();
    const randomNumber = parseInt(Math.random() * 10 + 1);


    const userInput= numBox.value.trim();

    if(userInput==="") {
        resBox.textContent=`Please enter a number`;
        return;
 }
    const Gnumber = Number(numBox.value);
    if(Gnumber>10 || Gnumber<0) {
        resBox.textContent=`Please enter a number between 1 - 10`;
    }
    else if(isNaN(Gnumber)){
        resBox.textContent=`Please enter a valid number`;
    }
    else if(Gnumber===randomNumber){
        resBox.textContent=`Congratulation! You guesses it right`;
    }
    else{
        resBox.textContent=`OOPS! Please try again`;
    }
})
'use strict'

let randomNumber=Math.trunc(Math.random()*10)+1;
console.log(randomNumber);
// document.querySelector('.number').textContent=randomNumber;
let score=20;

document.querySelector('.check').addEventListener('click',()=>{
    const guessValue=Number(document.querySelector('.guess').value);
    console.log(guessValue)
    if(!guessValue){
        document.querySelector('.message').textContent='no number!'
    }else if(guessValue===randomNumber){
        document.querySelector('.number').textContent=randomNumber;
        document.querySelector('.message').textContent='correct number...congratulations'
        document.querySelector('body').style.backgroundColor ='#60b347';
        document.querySelector('.number').style.width='30rem';
        

    }else if(guessValue >randomNumber){
        if(score>1){
            document.querySelector('.message').textContent='sorry the gueesed number is too high. Try Again...'
        score--
        document.querySelector('.score').textContent=score;
        }else{
            document.querySelector('.message').textContent='sorry you lost!'
            document.querySelector('.score').textContent=0;
        }
    
        
    }else if(guessValue<randomNumber){
        if(score>1){

        document.querySelector('.message').textContent='sorry the guessed number is too low .Try Again...'
        score--
        document.querySelector('.score').textContent=score; 
        }else{
            document.querySelector('.message').textContent='sorry you lost!'
            document.querySelector('.score').textContent=0;
        }
    }

}
)

document.querySelector('.again').addEventListener('click',()=>{
    randomNumber=Math.trunc(Math.random()*10)+1;
    document.querySelector('.score').textContent=20;
    document.querySelector('.message').textContent='Start Guessing....'
    document.querySelector('.number').textContent='?'
    document.querySelector('.guess').value='';
    document.querySelector('body').style.backgroundColor ='#222';
        document.querySelector('.number').style.width='30rem';

    
})


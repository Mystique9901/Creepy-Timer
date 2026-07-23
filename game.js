

let minuteCon = document.getElementById("minutes"); 
let secondCon = document.getElementById("seconds"); 

const video = document.getElementById("video");
const main = document.getElementById("main"); 


// state for timer 
let timeleft = 21; 
let timer = null ; 
let isRunning = false ; 


// define background sounds.. 
const clockSound = new Audio("sounds/clock.wav"); 
clockSound.loop = true; 
clockSound.volume = 0.90 ; 


const finishSound = new Audio("sounds/bitesound.mp3")
finishSound.loop = false; 
finishSound.volume = 1.00; 


// getting only seconds and then changing into both minutes and seconds .. , to update every single seconds 
function updateUI (seconds){
    minute = Math.floor(timeleft / 60 ) ; 
    second = timeleft % 60 ; 
    minuteCon.value = minute ; 
    secondCon.value = second ; 
}



// user's desire timer will have minutes and so.. to make it easy to handle, change into seconds..
function ToSeconds(){
    let minute = Number(minuteCon.value) ;
    let second = Number(secondCon.value);
    let toseconds = (minute * 60) + second ;  
    timeleft = toseconds ; 
    
 console.log(timeleft); 
 
}


 // when timer finish, as a suprise.. b2bn/ 
 function Finished(){
 
 
 main.innerHTML = ""  ; 
 finishSound.play(); 

 let text = document.createElement("s"); 
 text.innerText = " Game Over!!!!!!!!!!"; 
 text.className = "text"; 
 

    main.appendChild(text); 
   
}

// for start btn, play clock sounds and then.. ui change every seconds. 
function starting() {
    console.log("intervalbing"); 
     
    if(isRunning){
        return;
        console.log("already started."); 
        
    }

    clockSound.play(); 
    

    ToSeconds(); 

    
 
        timer = setInterval(()=> {

            
            
            timeleft-- ; 

            updateUI(timeleft);  
            console.log(timeleft); 


            if(timeleft === 0 ){

                
                clearInterval(timer); 

                console.log("finish"); 

                
                clockSound.pause(); 
                setTimeout(() => {
    alert("Congratulations!");
    Finished();
}, 100);
                
            } ; 
            
        }, 
        1000
    )
}


// for pause btn, stop running everysecond and pause the sound
// timern/ 
function pause (){
    console.log("pausing"); 
    clearInterval(timer); 
    clockSound.pause(); 

    
}


// for end btn. , clear the ui and can start new. 
function end(){
    console.log("stopping"); 
    clockSound.pause(); 
    clearInterval(timer); 
    timer = null ; 
    minuteCon.value =""; 
    secondCon.value ="";

    isRunning = false; 
}

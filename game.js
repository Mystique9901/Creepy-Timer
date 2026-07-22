

let minuteCon = document.getElementById("minutes"); 
let secondCon = document.getElementById("seconds"); 

let timeleft = 21; 
let timer = null ; 
let isRunning = false ; 



function updateUI (seconds){
    minute = Math.floor(timeleft / 60 ) ; 
    second = timeleft % 60 ; 
    minuteCon.value = minute ; 
    secondCon.value = second ; 
}


function ToSeconds(){
    let minute = Number(minuteCon.value) ;
    let second = Number(secondCon.value);
    let toseconds = (minute * 60) + second ;  
    timeleft = toseconds ; 
    
 console.log(timeleft); 
 
}


function starting() {
    console.log("intervalbing"); 
     
    if(isRunning){
        return;
        console.log("already started."); 
        
    }
    

    ToSeconds(); 

    
 
        timer = setInterval(()=> {

            
            timeleft-- ; 
            console.log(timeleft); 
            if(timeleft === 0 ){
                clearInterval(timer); 

                console.log("finish"); 
                alert("Congratulation...."); 
            }; 

            updateUI(timeleft); 

            if(timeleft ===0 ){
        return; 
            }

            
        }, 
        1000
    )
}


function pause (){
    console.log("pausing"); 
    clearInterval(timer); 

    
}


function end(){
    console.log("stopping"); 
    clearInterval(timer); 
    timer = null ; 
    minuteCon.value =""; 
    secondCon.value ="";

    isRunning = false; 
}

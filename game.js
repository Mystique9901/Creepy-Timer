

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
    let minute = minuteCon.value ;
    let second = secondCon.value; 
    let toseconds = (minute * 60) + second ;  
    
    timeleft = toseconds ; 
    console.log(timeleft); 
}


function starting(){
    if (isRunning){
        return; 
    }
    console.log("starting"); 
    isRunning = true;  
    ToSeconds(); 
    timer = setInterval(
        ()=> {
            console.log("intervaling"); 
           


            timeleft-- ; 
            console.log(timeleft); 

            if(timeleft === 0 ){
                clearInterval(timer); 
                console.log("finish"); 
            }; 

            updateUI(timeleft); 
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
    isRunning = false; 
}

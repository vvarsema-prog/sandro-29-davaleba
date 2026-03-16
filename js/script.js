
let fuel = () => {
    let fuelamount = document.getElementById("amount").value;
    console.log(fuelamount);

    if (fuelamount < 10){
        window.alert("chaamatet sawvavi");
    }
    
    else if(fuelamount <15 && fuelamount >10){
            document.getElementById("gori").style.backgroundColor = "#00ff40";
            document.getElementById("car").style.left = "450px";
        }
    else if(fuelamount <35 && fuelamount >25){
            document.getElementById("xashuri").style.backgroundColor = "#00ff40";
            document.getElementById("car").style.left = "850px";
        }
    else if(fuelamount <40 && fuelamount >25){
            document.getElementById("qutaisi").style.backgroundColor = "#00ff40";
            document.getElementById("car").style.left = "1250px";
        }
    else {
            document.getElementById("zgva").style.backgroundColor = "#00ff40";
            document.getElementById("car").style.left = "1650px";

             document.getElementById("car").style.transform = "rotate(180deg)";
        }
       if (fuelamount > 40){
        window.alert("tqve gadaacharbet sawvaavs");
     }

}
function display(a){
    document.getElementById("input").value += a;
}
function calci(){
    let exp = document.getElementById("input").value;
    document.getElementById("input").value = eval(exp);
}
function clearinp(){
    document.getElementById("input").value = "";
}

function playSound() {
    let sound = document.getElementById("clickSound");
    sound.currentTime = 0;
    sound.play();
}
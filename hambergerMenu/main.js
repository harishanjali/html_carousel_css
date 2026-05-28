const menu = document.querySelector('.menu');
console.log(menu);
let flag = false;
menu.onclick = ()=>{
    if(!flag){
        menu.classList.add('open');
        flag = true;
    }
    else{
        menu.classList.remove('open');
        flag = false;
    }
}
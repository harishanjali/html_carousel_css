let carouselImg = document.getElementById("carouselImg");
let prevBtn = document.getElementById("prevBtn");
let nextBtn = document.getElementById("nextBtn");
let number = document.getElementById("number");

console.log(carouselImg);

let arr = ["images/image1.jpg","images/image2.jpg","images/image3.jpg"]

let i = 0;

function showImg(i){
    carouselImg.src = arr[i]
    number.textContent = 'Image' + i;
}
nextBtn.onclick = function(){
    if(i==2){
        i=0;
    }
    else{
        i++;
    }
    showImg(i)
}

prevBtn.onclick = function(){
    if(i==0){
        i=2;
    }
    else{
        i--;
    }
    showImg(i);
}
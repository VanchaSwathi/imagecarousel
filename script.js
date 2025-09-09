const img = document.getElementById("img");
let index = 0;
const imgArray = ["img2.jpg","img3.jpg","img4.jpg","img5.jpg"];
function nextImage(){
    if(index >= imgArray.length){
        index=0;
    }
  img.src = imgArray[index];
  index++;
}
function prevImage(){
   if(index <= 0){
    index = imgArray.length - 1;
   }
   index--;
   img.src = imgArray[index];
}
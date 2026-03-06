let images = [
"https://picsum.photos/1200/400?1",
"https://picsum.photos/1200/400?2",
"https://picsum.photos/1200/400?3"
];

let index = 0;

setInterval(()=>{

index++;

if(index>=images.length) index=0;

document.getElementById("slideImg").src = images[index];

},3000);
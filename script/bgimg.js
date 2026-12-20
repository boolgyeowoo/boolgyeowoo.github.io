window.addEventListener("DOMContentLoaded", bgImg, true);
function bgImg() {
    if((window.innerWidth / window.innerHeight) <=0.875) {
        var background_img = "img/index/home_s_"; /*small(mobile) size window*/
        var number = Math.floor(Math.random() * 5) + 1;
        var container = document.getElementById("bgImage");
        background_img += number + ".jpg";
        container.style.backgroundImage = "url('" + background_img + "')";
       }
    else {
        var background_img = "img/index/home_l_";
        var number = Math.floor(Math.random() * 6) + 1;
        var container = document.getElementById("bgImage");
        background_img += number + ".jpg";
        container.style.backgroundImage = "url('" + background_img + "')";
    }
}

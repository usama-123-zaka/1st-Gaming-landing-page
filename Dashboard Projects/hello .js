var box1 = document.getElementById('leave');
var box2 = document.getElementById('dashboard');


if (localStorage.getItem('isChanged') == 'true') {
    changePlace();
}
function changePlace() {
    var parent = box1.parentNode;
    var temp = document.createElement('div'); 
    
    parent.insertBefore(temp, box1);
    parent.insertBefore(box1, box2);
    parent.insertBefore(box2, temp);
    temp.remove(); 
}
document.ondragstart = function(event) {
    if (event.target.classList.contains('move-item')) {
        event.target.style.opacity = "0.6";
    }
};

document.ondragover = function(event) {
    event.preventDefault();
};

document.ondrop = function(event) {
    var target = event.target.closest('.move-item');
    if (target) {
        changePlace(); 
        if (localStorage.getItem('isChanged') == 'true') {
            localStorage.setItem('isChanged', 'false');
        } else {
            localStorage.setItem('isChanged', 'true');
        }
    }
};

document.ondragend = function(event) {
    event.target.style.opacity = "1";
};

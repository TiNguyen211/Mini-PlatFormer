let keys = {};

window.addEventListener("keydown", function(e) {
    keys[e.code] = true;
});

window.addEventListener("keyup", function(e) {
    keys[e.code] = false;
});

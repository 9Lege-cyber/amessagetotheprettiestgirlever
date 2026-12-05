document.addEventListener("DOMContentLoaded", function () {

    const yesBtn = document.getElementById("yesBtn");
    const noBtn = document.getElementById("noBtn");

    // YES BUTTON: OPEN THE PROMISE PAGE
    if (yesBtn) {
        yesBtn.addEventListener("click", function () {
            window.location.href = "promise.html";
        });
    }

    // NO BUTTON: RUN AWAY
    if (noBtn) {

        function moveButton() {

            const width = noBtn.offsetWidth;
            const height = noBtn.offsetHeight;

            const maxX = window.innerWidth - width - 20;
            const maxY = window.innerHeight - height - 20;

            const x = 10 + Math.random() * Math.max(0, maxX - 10);
            const y = 10 + Math.random() * Math.max(0, maxY - 10);

            noBtn.style.position = "fixed";
            noBtn.style.left = x + "px";
            noBtn.style.top = y + "px";
            noBtn.style.zIndex = "9999";
        }

        noBtn.addEventListener("pointerenter", moveButton);
        noBtn.addEventListener("pointerdown", function (event) {
            event.preventDefault();
            moveButton();
        });
    }

});
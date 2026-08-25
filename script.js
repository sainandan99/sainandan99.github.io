const menuButton =
    document.getElementById("menuButton");

const navigation =
    document.getElementById("navigation");


menuButton.addEventListener(
    "click",
    function () {

        navigation.classList.toggle(
            "active"
        );

    }
);


const navLinks =
    navigation.querySelectorAll("a");


navLinks.forEach(link => {

    link.addEventListener(
        "click",
        function () {

            navigation.classList.remove(
                "active"
            );

        }
    );

});

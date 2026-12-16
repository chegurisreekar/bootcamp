
var users = [
    {
        name: "Sheru Bhaii",
        gender: "Male | Legend 😎",
        image: "images.jpg"
    },

    {
        name: "Jane Doe",
        gender: "Female",
        image: "jane.png"
    }
];

var currId = 0;


// Toggle User Function
function toggleUser() {

    currId = 1 - currId;

    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");
    var userImage = document.getElementById("user-image");

    userName.innerHTML = users[currId].name;
    userGender.innerHTML = users[currId].gender;
    userImage.src = users[currId].image;

}


// Random User Function
function randomUser() {

    fetch("https://randomuser.me/api/")

        .then(function(res) {
            return res.json();
        })

        .then(function(data) {

            var userName = document.getElementById("user-name");
            var userGender = document.getElementById("user-gender");
            var userImage = document.getElementById("user-image");

            userName.innerHTML =
                data.results[0].name.first + " " +
                data.results[0].name.last;

            userGender.innerHTML = data.results[0].gender;

            userImage.src = data.results[0].picture.large;

        })

        .catch(function(err) {
            console.log("Error occurred: " + err);
        });

}
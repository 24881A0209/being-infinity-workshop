// alert("HELLO FROM JS");
var users = [
    {
        "name": "John Doe",
        "Gender": "Male",
        "Image": "john.png"
    },
    {
        "name": "Jane Doe",
        "Gender": "Female",
        "Image": "jane.png"
    }
]
var curId = 0;

// in index.html
// button onclick="toggle user"

function toggleuser(){
    curId = (curId +1) % users.length;
    var userImage = document.getElementById("user-image");
    var userName = document.getElementById("user-name");
    var userGender = document.getElementById("user-gender");

    userImage.src=users[curId].Image;
    userName.innerHTML =users[curId].name;
    userGender.innerHTML =users[curId].Gender
}

function randomUser(){
    fetch("http://randomuser.me/api/")
    .then(function(res){
        return res.json();
    })
    .then(function(data){
        var userImage = document.getElementById("user-image");
        var userName = document.getElementById("user-name");
        var userGender = document.getElementById("user-gender");

        userImage.src = data.results[0].picture.large;
        userName.innerHTML = data.results[0].name.first + " "+ data.results[0].name.last;
        userGender.innerHTML = data.results[0].gender
    })
    .catch(function(err){
        console.log(err);
    })

}

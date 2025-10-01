let removeFriend = document.querySelector("#remove");
let addFriend = document.querySelector("#add");
let staTus = document.querySelector("h5");

addFriend.addEventListener("click", function (){
    staTus.innerHTML = "Friend";
    staTus.style.color = "green";
});

removeFriend.addEventListener("click", function (){
    staTus.innerHTML = "Stranger";
    staTus.style.color = "red";
});
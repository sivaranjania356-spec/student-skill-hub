let texts = [
    "Learn New Skills",
    "Build Projects",
    "Become Developer"
];

let index = 0;

setInterval(() => {
    let text = document.getElementById("changingText");

    if(text){
        index++;

        if(index >= texts.length){
            index = 0;
        }

        text.innerHTML = texts[index];
    }
}, 2000);

function registerEvent(){
    alert("Successfully Registered!");
}

function validateForm(){

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if(name === "" || email === ""){
        alert("Fill all fields");
        return false;
    }

    alert("Message Sent Successfully");
    return true;
}

let search = document.getElementById("searchCourse");

if(search){

    search.addEventListener("keyup", function(){

        let value = this.value.toLowerCase();

        let courses =
        document.querySelectorAll("#courseList .card");

        courses.forEach(course => {

            if(course.innerText.toLowerCase().includes(value)){
                course.style.display = "block";
            }
            else{
                course.style.display = "none";
            }

        });

    });

}

function sendMessage(){

    let message =
    document.getElementById("userMessage").value;

    if(message.trim() === ""){
        return;
    }

    fetch('/chatbot', {
        method:'POST',
        headers:{
            'Content-Type':
            'application/x-www-form-urlencoded'
        },
        body:'message=' +
        encodeURIComponent(message)
    })
    .then(response => response.text())
    .then(data => {

        document.getElementById("botReply").innerHTML =
        "<b>AI:</b> " + data;

    })
    .catch(error => {

        document.getElementById("botReply").innerHTML =
        "Error connecting to AI";

    });

    document.getElementById("userMessage").value = "";
}
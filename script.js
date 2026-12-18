function greetVisitor() {
  const name = document.getElementById("nameInput").value;
  const message = document.getElementById("message");

  if (name === "") {
    message.textContent = "Please type your name first.";
  } else {
    message.textContent = "Hello, " + name + "!";
  }
}
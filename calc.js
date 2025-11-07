document.getElementById("sumForm").addEventListener("submit", function (e) {
  e.preventDefault();
  sumTwoNumbers();
});

function sumTwoNumbers(e) {
  const firstInput = document.getElementById("first_number");
  console.log(firstInput);
  const secondInput = document.getElementById("second_number");
  const sumElement = document.getElementById("sum");
  const firstInputValue = firstInput.value;
  console.log(firstInputValue);
  const secondInputValue = secondInput.value;
  console.log(secondInputValue);
  const sumResult = Number(firstInputValue) + Number(secondInputValue);
  sumElement.innerText = sumResult;
}

document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault();
  contactUs();
});

function contactUs() {
  const email = document.getElementById("email_input");
  const textArea = document.getElementById("message_input");
  const emailResponse = document.getElementById("email");
  const message = document.getElementById("message");
  emailResponse.innerText = email.value;
  message.innerText = textArea.value;
}

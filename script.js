const form = document.querySelector("#form");
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const submitButton = document.querySelector("#submit");
  const successMessage = document.querySelector("#success");
  if(submitButton.textContent=== 'reset'){
    document.querySelector("#email").value = "";
    document.querySelector("#password").value="";
    submitButton.textContent="submit";
    successMessage.textContent="";
    return;
  }
  const email = document.querySelector("#email").value.trim();
  const password = document.querySelector("#password").value.trim();

  const emailError = document.querySelector("#emailError");
  const passwordError = document.querySelector("#passwordError");
  
  
  // Clear previous errors
  emailError.textContent = "";
  passwordError.textContent = "";
  const emailRegex = /^.{3,}@.+\..+$/;
  const passwordRegex = /^.{8,}$/;
  let isValid = true;
  // email validation
  if(!emailRegex.test(email)){
    emailError.textContent = "Email must have at least 3 characters and include @ and ."
    isValid=false;
  }
  if(!passwordRegex.test(password)){
    passwordError.textContent="password must be at least 8 characters";
    isValid = false;
  }
  if(isValid){
    successMessage.textContent="All good to go!";
    submitButton.textContent = "reset";
  }
});

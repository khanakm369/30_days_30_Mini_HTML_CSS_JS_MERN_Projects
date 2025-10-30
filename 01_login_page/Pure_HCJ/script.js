const handleOnSubmit = (e) => {
    debugger
    e.preventDefault();

   let emailValue = document.getElementById('email').value ;
   let passwordValue = document.getElementById('password').value ;
   let dateTime = document.getElementById('date_and_time').value;

   let gender = document.querySelector('input[name="gender"]:checked')?.value; //recommended 


   console.log("Email Value " +  emailValue)
   console.log("Password Value" + passwordValue)
   console.log("Date Time Picker" + dateTime)
   console.log("Radio Name " + gender)
}
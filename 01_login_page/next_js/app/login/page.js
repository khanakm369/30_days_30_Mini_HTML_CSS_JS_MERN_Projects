"use client"
import React from 'react'
import { useState } from 'react';
import './style.css'

export default function SignInPage() {

    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const [gender , setGender] = useState("");
    const [datetime , setDateTime] = useState("");
    const [checkBox , setCheckBox] = useState([])

    const handleOnSubmit = (e) => {
        e.preventDefault();

        console.log("Email: " , email)
        console.log("Password : " , password)
        console.log("Gender:" , gender);
        console.log("Date and Time" , datetime)
    }
  return (
    <div>

        <form onSubmit={handleOnSubmit}>
            <label> Login Page </label>
        <input
          type="email"
          placeholder="Enter Your Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <br></br>
        <input 
            type='password'
            placeholder='Enter the password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
        />
         <br></br>
          <label>
          <input
            type="radio"
            name="gender"
            value="male"
            checked={gender === "male"}
            onChange={(e) => setGender(e.target.value)}
          />
          Male
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="female"
            checked={gender === "female"}
            onChange={(e) => setGender(e.target.value)}
          />
          Female
        </label>
         <br></br>

         <label className="checkbox-group">
        <input
          type="checkbox"
          checked={isChecked}
          onChange={() => setIsChecked(!isChecked)}
        />
        Accept Terms ✔
      </label>

        <input type='datetime-local' name='timepicker' value={datetime} onChange={(e) => setDateTime(e.target.value)} />
         <br></br>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

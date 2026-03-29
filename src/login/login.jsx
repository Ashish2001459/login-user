import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth'
import React, { useEffect, useRef, useState } from 'react'
import PhoneInput from 'react-phone-number-input'
import 'react-phone-number-input/style.css'
import { auth } from '../firebase/firebase';
const Phonelogin=()=>{
       const recaptchaRef=useRef(null)
       const [phone, setphone] = useState("")
       const [user, setuser] = useState(null)
       const [otp, setotp] = useState("")
          useEffect(()=>{
      if(!recaptchaRef.current){
          recaptchaRef.current= new RecaptchaVerifier(auth,"recaptcha",{size:"invisible"})
      }
    },[]);
     const sendotp =async()=>{
        try{
          const confirmation = await signInWithPhoneNumber(auth, phone, recaptchaRef.current)
setuser(confirmation)
          }catch(err){
        console.log(err)
       }
       }
       const verifyotp=async()=>{
        try{
          await user.confirm(otp)
       }catch(error){
        alert(error)
       }
      
      }
  return (
 <div className='loginphone'>
    <PhoneInput
      country="US"
      placeholder="Enter phone number"
      value={phone}
      onChange={(phone)=>setphone(phone)}/>

      <div className="otp-section">
          <input onChange={(e)=>setotp(e.target.value)}
            type="text"
           placeholder="Enter OTP"
      
          />
          <button onClick={sendotp} className="btn">
            Send OTP
          </button>
          <div id="recaptcha"></div>
          <button onClick={verifyotp} className="btn">
            Verify OTP
          </button>
      </div>
      </div>
  )
}
export default Phonelogin;
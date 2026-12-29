import React, { useCallback, useState } from 'react'
import './Form.css'
import {formStyles}  from './FormStyle';
function FormTask() {
    const [formData, setFormData] = useState({
        fname:'',
        lname:'',
        password:'',
        rpassword:'',
        email:'',
        phone:'',
        message:'',
        color:'#000000',
        gender:'',
        range:'50',
        age:'',
        file:null,
        url:'',
        time:'',
        date:'',
        country:''
    })

    const [errors,setErrors] = useState({});
    const [isSubmitted,setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Validation function
    const isValidEmail =useCallback((email)=>{
        const emailRegex = /^\S+@\S+\.\S+$/;
        return emailRegex.test(email);
    }, []);

    const isValidPhoneNumber =useCallback((phone)=>{
        const phoneRegex = /^\d{10}$/;
        return phoneRegex.test(phone);
    }, []);

    const isValidPassword = useCallback((password) =>{
        const symbolregex = /[!@#$%^&*(),.?":{}|<>]/;
        const numberRegex =  /[0-9]/;
        const upperCaseRegex = /[A-Z]/;
        const lowerCaseRegex = /[a-z]/;
        return(
            password.length >= 8 &&
            symbolregex.test(password) &&
            numberRegex.test(password) &&
            upperCaseRegex.test(password) &&
            lowerCaseRegex.test(password)
        );
    }, []);

    const isValidAge = useCallback((age) =>{
        const ageNum = parseInt(age, 10);
        return !isNaN(ageNum) && ageNum >= 18 && ageNum <= 100;
    }, []);

    const isValidurl = useCallback((url) =>{
        try {
            new URL(url);
            return true;
        } catch {
            return false;
        }
    }, []);
    
//    Form Validation 
    const validateForm = useCallback(() =>{
        let newErrors = {};

        // First Name validation
        if(!formData.fname.trim()){
            newErrors.fname = 'First Name is required';
        }

         // Last Name validation
        if(!formData.lname.trim()){
            newErrors.lname = 'Last Name is required';
        }

        // Email validation
        if(!formData.email){
            newErrors.email = 'Email is required';
        }else if(!isValidEmail(formData.email)){
            newErrors.email = 'Invalid email format';
        }

        // Phone validation
        if(!formData.phone){
            newErrors.phone = 'Phone number is required';
        }else if(!isValidPhoneNumber(formData.phone)){
            newErrors.phone = 'phone number must be 10 digit';
        }

        // Password validation
        if(!formData.password){
            newErrors.password = 'password  is required';
        }else if(!isValidPassword(formData.password)){
            newErrors.password = 'Password must be at least 8 characters long and contain at least one symbol, one number, one uppercase letter, and one lowercase letter';
        }

        // Retype password validation
        if(!formData.rpassword){
            newErrors.rpassword ="Retype password is required";
        }else if(formData.password !== formData.rpassword){
            newErrors.rpassword ="Password do not match";
        }

        // Age validation
        if(!formData.age){
            newErrors.age = "Age is required";
        }else if(!isValidAge(formData.age)){
            newErrors.age = "Age must be between 18  and 100";
        }

        // Message validation
        if(!formData.message.trim())    {
            newErrors.message = "Message is  required";
        }else if(formData.message.length <10){
            newErrors.message = "Mesaage must be at least 10 characters long";
        }

        // Gender validation
        if(!formData.gender){
        newErrors.gender ="Select at least one gender";
        }

        // File validation
        if(!formData.file){
        newErrors.file = "file is required";
        }

        // Country validation
        if(!formData.country){
        newErrors.country = "country is required";
        }

        // URL validation
        if(!formData.url){
        newErrors.url ="URL is required";
        }

        // Time validation
        if(!formData.time){
        newErrors.time ="Time is required";
        }

        // Date validation
        if(!formData.date){
        newErrors.date = "Date is required"
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
        
    }, [formData, isValidEmail, isValidPhoneNumber, isValidPassword, isValidAge, isValidurl]);
    
    console.log("errors", errors);

    // Handle Submit Form 
    const handleSubmitForm =  async (e) =>{
        e.preventDefault();
        setIsSubmitting(true);

        const isValid = validateForm();
        if(isValid){
            try{
                // simulate API Call 
                await new Promise(resolve => setTimeout(resolve, 1000));
                console.log("Form sumitted sucessfully", formData); 
                setIsSubmitted(true);
                //Reset form after successful submission 
                setFormData({
                    fname: '',
                    lname: '',
                    password: '',
                    rpassword: '',
                    email: '',
                    phone: '',
                    message: '',
                    color: '#000000',
                    gender: '',
                    range: '50',
                    age: '',
                    file: null,
                    url: '',
                    time: '',
                    date: '',
                    country: ''
                });
            } catch (error){
                console.error("Form Submisssion Failed", error);
            }
 
        }else{
            console.log("Form validation failed");
        }
      setIsSubmitting(false);
    };

    //Handle input chanage
    const handleChange = (e) =>{
        const{name, type, value, files} = e.target;
        setFormData(preData =>({
            ...preData,
            [name]: type === 'file'? files[0]: value
        }) );
        
        //clear error when user starts typing
        if (errors[name]){
            setErrors(preErros =>({
                ...preErros,
                [name]:''
            }))
        }
    };

    //Reset form 
    const resetForm = () =>{
        setFormData({
        fname: '',
        lname: '',
        password: '',
        rpassword: '',
        email: '',
        phone: '',
        message: '',
        color: '#000000',
        gender: '',
        range: '50',
        age: '',
        file: null,
        url: '',
        time: '',
        date: '',
        country: ''
        });
        setErrors({});
        setIsSubmitted(false);
    };


    if(isSubmitted){
        return (
            <div style={formStyles.container}>
                <div style={formStyles.submittedData}>
                    <h3>Form Submitted Successfully!</h3>
                    <p>Thank you for your submission. Your data has been processed.</p>
                    <button 
                        onClick={resetForm} 
                        style={{...formStyles.submitBtn, marginTop: '15px'}} >
                        Submit Another Form
                    </button>
                </div>
            </div>
        );
    }
    return (
    <>
        <form onSubmit={handleSubmitForm} className='form-container' style={formStyles.container}>
            <h2 style={formStyles.title}>User Registration Form</h2>

             {/* First Name */}
            <div className='form-group' sstyle={formStyles.group}>
                <label  htmlFor='fname' style={formStyles.label} >First Name
                <span style={formStyles.required}>*</span>
                </label>
                <input 
                    type='text' 
                    id='fname' 
                    name='fname' 
                    value={formData.fname} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.fname ? formStyles.inputError : {})
                        }}
                    />
                 {errors.fname && <span style={formStyles.error}>{errors.fname}</span>}
            </div>

            {/* Last Name */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='lname'>Last Name
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='text' 
                    id='lname' 
                    name='lname' 
                    value={formData.lname} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.lname ? formStyles.inputError : {})
                        }}
                    />
                 {errors.lname && <span style={formStyles.error}>{errors.lname}</span>}
            </div>

            {/* Password */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='password'>Password
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='password' 
                    id='password' 
                    name='password' 
                    value={formData.password} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.lname ? formStyles.inputError : {})
                        }} 
                    />
                 {errors.password && <span style={formStyles.error}>{errors.password}</span>}
            </div>

            {/* Retype Password */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='rpassword'>Retype password
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='password' 
                    id='rpassword' 
                    name='rpassword' 
                    value={formData.rpassword} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.rpassword ? formStyles.inputError : {})
                        }}
                    />
                  {errors.rpassword && <span style={formStyles.error}>{errors.rpassword}</span>}
            </div>

            {/* Email */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='email'>Email
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='email' 
                    id='email' 
                    name='email' 
                    value={formData.email} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.email ? formStyles.inputError : {})
                        }}
                    />
                 {errors.email && <span style={formStyles.error}>{errors.email}</span>}
            </div>

            {/* Phone */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='phone'>Mobile
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='phone' 
                    id='phone' 
                    name='phone' 
                    value={formData.phone} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.phone ? formStyles.inputError : {})
                        }}
                    />
                {errors.phone && <span style={formStyles.error}>{errors.phone}</span>}
            </div>
            
            {/* Message */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='message'>message
                <span style={formStyles.required}>*</span></label>
                <textarea 
                    type='text' 
                    id='message' 
                    name='message' 
                    value={formData.message} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.message ? formStyles.inputError : {})
                        }}
                    />
                 {errors.message && <span style={formStyles.error}>{errors.message}</span>}
            </div>

            {/* Gender */}
            <div style={formStyles.group}>
                <label style={formStyles.label} htmlFor='gender'>Gender
                <span style={formStyles.required}>*</span></label>
                <div style={formStyles.radioGroup}>
                  <label style={formStyles.radioLabel}>
                        <input 
                            type='radio' 
                            checked={formData.gender === 'Girl'}
                            name='gender' 
                            value='Girl'
                            onChange={handleChange}
                            style={formStyles.radio}
                            />
                        Girl
                    </label>
                    <label style={formStyles.radioLabel}>
                        <input 
                            type='radio' 
                            checked={formData.gender === 'Boy'} 
                            name='gender' 
                            value='Boy'
                            onChange={handleChange}
                            style={formStyles.radio}
                            />
                        Boy
                    </label>
                    <label style={formStyles.radioLabel}>
                            <input
                                type="radio"
                                name="gender"
                                value="Other"
                                checked={formData.gender === 'Other'}
                                onChange={handleChange}
                                style={formStyles.radio}
                            />
                            Other
                    </label>
                 </div>
                {errors.gender && <span style={formStyles.error}>{errors.gender}</span>}
            </div>

            {/* File Upload */}
            <div style={formStyles.group}>
                <label htmlFor='file' style={formStyles.label}
                >File Upload (Profile picture / Document)
                <span style={formStyles.required}>*</span></label>
                <input 
                    type="file"
                    id="file"
                    name="file"
                    onChange={handleChange}
                    accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                    style={{
                    ...formStyles.input,
                    ...(errors.file ? formStyles.inputError : {})
                    }}
                    />
                    {errors.file && <span style={formStyles.error}>{errors.file}</span>}
            </div>

            {/* Color Picker */}
            <div style={formStyles.group}>
                <label htmlFor='color' style={formStyles.label}>Color Picker
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='color' 
                    id='color' 
                    name='color' 
                    value={formData.color} 
                    onChange={handleChange}
                    style={formStyles.input}   
                    />
            </div>
            
            {/* Range */}
            <div style={formStyles.group}>
                <label htmlFor='range' style={formStyles.label}>Select the Range
                 <span style={formStyles.required}>*</span></label>
                <input  
                    type='range' 
                    id='range'  
                    name='range' 
                    min="0" 
                    max="100" 
                    value={formData.range} 
                    onChange={handleChange}
                    style={formStyles.input}
                    />
            </div>
            
            {/* Age */}
            <div style={formStyles.group}>
                <label htmlFor='age' style={formStyles.label}>Age Number
                <span style={formStyles.required}>*</span></label>
                <input 
                    type="number"
                    id="age"
                    name="age"
                    value={formData.age}
                    onChange={handleChange}
                    min="18"
                    max="100"
                    style={{
                    ...formStyles.input,
                    ...(errors.age ? formStyles.inputError : {})
                    }}
                    />
                 {errors.age && <span style={formStyles.error}>{errors.age}</span>}
            </div>
            {/* <div className='form-group' style={formStyles.group}>
                <label className='label' htmlFor='search'>Search</label>
                 <span style={formStyles.required}>*</span>
                <input className='input' type='search' id='search' name='search' value={formData.search} onChange={handleChange}/>
            </div> */}

            {/* URL */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='url'>URL
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type='url' 
                    id='url' 
                    name='url' 
                    value={formData.url}
                    onChange={handleChange}
                    placeholder="https://example.com"
                    style={{
                        ...formStyles.input,
                    ...(errors.url ? formStyles.inputError : {})
                     }}
                    />
                 {errors.url && <span style={formStyles.error}>{errors.url}</span>}
            </div>

            {/* Time */}
            <div style={formStyles.group}>
                <label className='label' htmlFor='time'>Time
                 <span style={formStyles.required}>*</span></label>
                <input 
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    style={{
                    ...formStyles.input,
                    ...(errors.time ? formStyles.inputError : {})
                    }} 
                    />
                     {errors.time && <span style={formStyles.error}>{errors.time}</span>}
            </div>

            {/* Date */}
            <div style={formStyles.group}>
                <label htmlFor="date" style={formStyles.label}>
                    Date <span style={formStyles.required}>*</span>
                </label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    style={{
                    ...formStyles.input,
                    ...(errors.date ? formStyles.inputError : {})
                    }}
                />
                   {errors.date && <span style={formStyles.error}>{errors.date}</span>}
            </div>

            {/* Country */}
            <div style={formStyles.group}>
                <label style={formStyles.label} htmlFor='country'>Country
                 <span style={formStyles.required}>*</span></label>
                <select 
                    id="country" 
                    name="country" 
                    value={formData.country} 
                    onChange={handleChange}
                    style={{
                        ...formStyles.input,
                        ...(errors.country ? formStyles.inputError : {})
                        }}
                    >
                    <option className='input' >Select</option>
                    <option className='input' value={"india"} >India</option>
                    <option className='input' value={"Japan"} >Japan</option>
                    <option className='input' value={"USA"}>USA</option>
                    <option className='input' value={"Singapore"} >Singapore</option>
                </select>
                      {errors.country && <span style={formStyles.error}>{errors.country}</span>}

            </div>
            
{/* Submit Button */}
                <div style={formStyles.group}>
                    <button
                        type="submit"
                        onClick={handleSubmitForm}
                        disabled={isSubmitting}
                        style={{
                        ...formStyles.submitBtn,
                        opacity: isSubmitting ? 0.7 : 1,
                        cursor: isSubmitting ? 'not-allowed' : 'pointer'
                        }}
                    >
                        {isSubmitting ? 'Submitting...' : 'Submit'}
                    </button>
                </div>
        </form>
    </>
  )
}

export default FormTask
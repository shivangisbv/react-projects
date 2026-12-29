import React, { useState } from 'react';
import { formStyles } from './FormStyle';

function FormTask() {
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        password: '',
        rpassword: '',
        email: '',
        phone: '',
        message: '',
        color: '#000000',
        gender: [],
        range: '50',
        age: '',
        file: null,
        search: '',
        url: '',
        time: '',
        date: '',
        country: ''
    });

    const [errors, setErrors] = useState({});
    const [isSubmitted, setIsSubmitted] = useState(false);

    const isValidEmail = (email) => {
        const emailRegex = /^\S+@\S+\.\S+$/;
        return emailRegex.test(email);
    };

    const isValidPhoneNumber = (phone) => {
        const phoneRegex = /^\d{10}$/;
        return phoneRegex.test(phone);
    };

    const isValidPassword = (password) => {
        const symbolregex = /[!@#$%^&*(),.?":{}|<>]/;
        const numberRegex = /[0-9]/;
        const upperCaseRegex = /[A-Z]/;
        const lowerCaseRegex = /[a-z]/;
        return (
            password.length >= 8 &&
            symbolregex.test(password) &&
            numberRegex.test(password) &&
            upperCaseRegex.test(password) &&
            lowerCaseRegex.test(password)
        );
    };

    const isValidAge = (age) => {
        return parseInt(age) >= 18 && parseInt(age) <= 100;
    };

    const validateForm = () => {
        let newErrors = {};
        
        if (!formData.fname.trim()) {
            newErrors.fname = 'First Name is required';
        }
        
        if (!formData.lname.trim()) {
            newErrors.lname = 'Last Name is required';
        }
        
        if (!formData.email) {
            newErrors.email = 'Email is required';
        } else if (!isValidEmail(formData.email)) {
            newErrors.email = 'Invalid email format';
        }
        
        if (!formData.phone) {
            newErrors.phone = 'Phone number is required';
        } else if (!isValidPhoneNumber(formData.phone)) {
            newErrors.phone = 'Phone number must be 10 digits';
        }
        
        if (!formData.password) {
            newErrors.password = 'Password is required';
        } else if (!isValidPassword(formData.password)) {
            newErrors.password = 'Password must be at least 8 characters long and contain at least one symbol, one number, one uppercase letter, and one lowercase letter';
        }
        
        if (!formData.rpassword) {
            newErrors.rpassword = "Retype password is required";
        } else if (formData.password !== formData.rpassword) {
            newErrors.rpassword = "Passwords do not match";
        }
        
        if (!formData.age) {
            newErrors.age = "Age is required";
        } else if (!isValidAge(formData.age)) {
            newErrors.age = "Age must be between 18 and 100";
        }
        
        if (!formData.message.trim()) {
            newErrors.message = "Message is required";
        } else if (formData.message.length < 10) {
            newErrors.message = "Message must be at least 10 characters long";
        }
        
        if (formData.gender.length === 0) {
            newErrors.gender = "Select at least one gender";
        }
        
        if (!formData.file) {
            newErrors.file = "File is required";
        }
        
        if (!formData.country) {
            newErrors.country = "Country is required";
        }
        
        if (!formData.url) {
            newErrors.url = "URL is required";
        }
        
        if (!formData.time) {
            newErrors.time = "Time is required";
        }
        
        if (!formData.date) {
            newErrors.date = "Date is required";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmitForm = (e) => {
        e.preventDefault();
        const isValid = validateForm();
        
        if (isValid) {
            console.log("Form submitted successfully", formData);
            setIsSubmitted(true);
        } else {
            console.log("Form validation failed");
            setIsSubmitted(false);
        }
    };

    const handleChange = (e) => {
        const { name, type, value, files } = e.target;
        setFormData(prevData => ({
            ...prevData,
            [name]: type === 'file' ? files[0] : value
        }));
    };

    const handleRadioChange = (e) => {
        const { value, checked } = e.target;
        let updatedGender = [...formData.gender];
        
        if (checked) {
            updatedGender.push(value);
        } else {
            updatedGender = updatedGender.filter(g => g !== value);
        }
        
        setFormData({
            ...formData,
            gender: updatedGender,
        });
    };

    return (
        <>
            <form onSubmit={handleSubmitForm} className='form-container' style={formStyles.container}>
                <h2 style={formStyles.title}>User Registration Form</h2>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='fname' style={formStyles.label}>
                        First Name <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='text' 
                        id='fname' 
                        name='fname' 
                        value={formData.fname} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.fname && <span style={formStyles.error}>{errors.fname}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='lname' style={formStyles.label}>
                        Last Name <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='text' 
                        id='lname' 
                        name='lname' 
                        value={formData.lname} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.lname && <span style={formStyles.error}>{errors.lname}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='password' style={formStyles.label}>
                        Password <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='password' 
                        id='password' 
                        name='password' 
                        value={formData.password} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.password && <span style={formStyles.error}>{errors.password}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='rpassword' style={formStyles.label}>
                        Retype Password <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='password' 
                        id='rpassword' 
                        name='rpassword' 
                        value={formData.rpassword} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.rpassword && <span style={formStyles.error}>{errors.rpassword}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='email' style={formStyles.label}>
                        Email <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='email' 
                        id='email' 
                        name='email' 
                        value={formData.email} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.email && <span style={formStyles.error}>{errors.email}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='phone' style={formStyles.label}>
                        Mobile <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='tel' 
                        id='phone' 
                        name='phone' 
                        value={formData.phone} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.phone && <span style={formStyles.error}>{errors.phone}</span>}
                </div>

                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='message' style={formStyles.label}>
                        Message <span style={formStyles.required}>*</span>
                    </label>
                    <textarea 
                        className='input' 
                        id='message' 
                        name='message' 
                        value={formData.message} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.message && <span style={formStyles.error}>{errors.message}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' style={formStyles.label}>
                        Gender <span style={formStyles.required}>*</span>
                    </label>
                    <div style={formStyles.radioGroup}>
                        <label style={formStyles.radioLabel}>
                            <input 
                                type='checkbox' 
                                value="Girl" 
                                checked={formData.gender.includes("Girl")} 
                                onChange={handleRadioChange}
                                style={formStyles.radio}
                            />
                            Girl
                        </label>
                        <label style={formStyles.radioLabel}>
                            <input 
                                type='checkbox' 
                                value="Boy" 
                                checked={formData.gender.includes("Boy")} 
                                onChange={handleRadioChange}
                                style={formStyles.radio}
                            />
                            Boy
                        </label>
                    </div>
                    {errors.gender && <span style={formStyles.error}>{errors.gender}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='file' style={formStyles.label}>
                        File Upload (Profile picture / Document) <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='file' 
                        id='file' 
                        name='file' 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.file && <span style={formStyles.error}>{errors.file}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='color' style={formStyles.label}>
                        Color Picker
                    </label>
                    <input 
                        className='input' 
                        type='color' 
                        id='color' 
                        name='color' 
                        value={formData.color} 
                        onChange={handleChange}
                        style={{...formStyles.input, height: '40px'}}
                    />
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='range' style={formStyles.label}>
                        Select the Range
                    </label>
                    <input 
                        className='input' 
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
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='age' style={formStyles.label}>
                        Age Number <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='number' 
                        id='age' 
                        name='age' 
                        value={formData.age} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.age && <span style={formStyles.error}>{errors.age}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='url' style={formStyles.label}>
                        URL <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='url' 
                        id='url' 
                        name='url' 
                        value={formData.url} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.url && <span style={formStyles.error}>{errors.url}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='time' style={formStyles.label}>
                        Time <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='time' 
                        id='time' 
                        name='time' 
                        value={formData.time} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.time && <span style={formStyles.error}>{errors.time}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='date' style={formStyles.label}>
                        Date <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='date' 
                        id='date' 
                        name='date' 
                        value={formData.date} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                    {errors.date && <span style={formStyles.error}>{errors.date}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='country' style={formStyles.label}>
                        Country <span style={formStyles.required}>*</span>
                    </label>
                    <select 
                        id="country" 
                        name="country" 
                        value={formData.country} 
                        onChange={handleChange}
                        style={formStyles.input}
                    >
                        <option value="">Select</option>
                        <option value="india">India</option>
                        <option value="Japan">Japan</option>
                        <option value="USA">USA</option>
                        <option value="Singapore">Singapore</option>
                    </select>
                    {errors.country && <span style={formStyles.error}>{errors.country}</span>}
                </div>
                
                <div className='form-group' style={formStyles.group}>
                    <button 
                        className='submit' 
                        type='submit' 
                        id='submit'
                        style={formStyles.submitBtn}
                    >
                        Submit
                    </button>
                </div>
            </form>

            {isSubmitted && (
                <div style={formStyles.submittedData}>
                    <h3>Submitted Data:</h3>
                    <div style={formStyles.dataDisplay}>
                        {Object.entries(formData).map(([key, value]) => (
                            <div key={key} style={formStyles.dataItem}>
                                <strong>{key}:</strong> {value.toString()}
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </>
    );
}

export default FormTask;
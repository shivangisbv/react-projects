import React, { useState, useCallback, useMemo } from 'react';
import './Form.css';
import { formStyles } from './FormStyle';

function FormData() {
    const [formData, setFormData] = useState({
        fname: '',
        lname: '',
        password: '',
        rpassword: '',
        email: '',
        mobile: '',
        message: '',
        color: '#000000',
        range: '50',
        phone: '',
        file: null,
        search: '',
        url: '',
        time: '',
        date: '',
        country: '',
        gender: ''
    });

    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // Validation rules object for better maintainability
    const validationRules = useMemo(() => ({
        fname: {
            required: true,
            minLength: 2,
            maxLength: 50,
            pattern: /^[a-zA-Z\s]+$/,
            message: {
                required: 'First name is required',
                minLength: 'First name must be at least 2 characters',
                maxLength: 'First name cannot exceed 50 characters',
                pattern: 'First name can only contain letters and spaces'
            }
        },
        lname: {
            required: true,
            minLength: 2,
            maxLength: 50,
            pattern: /^[a-zA-Z\s]+$/,
            message: {
                required: 'Last name is required',
                minLength: 'Last name must be at least 2 characters',
                maxLength: 'Last name cannot exceed 50 characters',
                pattern: 'Last name can only contain letters and spaces'
            }
        },
        password: {
            required: true,
            minLength: 6,
            pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d@$!%*?&]{6,}$/,
            message: {
                required: 'Password is required',
                minLength: 'Password must be at least 6 characters',
                pattern: 'Password must contain at least one uppercase, one lowercase, and one number'
            }
        },
        rpassword: {
            required: true,
            match: 'password',
            message: {
                required: 'Please confirm your password',
                match: 'Passwords do not match'
            }
        },
        email: {
            required: true,
            pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            message: {
                required: 'Email is required',
                pattern: 'Please enter a valid email address'
            }
        },
        mobile: {
            required: true,
            pattern: /^[6-9]\d{9}$/,
            message: {
                required: 'Mobile number is required',
                pattern: 'Please enter a valid 10-digit mobile number starting with 6-9'
            }
        },
        phone: {
            required: true,
            pattern: /^[6-9]\d{9}$/,
            message: {
                required: 'Phone number is required',
                pattern: 'Please enter a valid 10-digit phone number starting with 6-9'
            }
        },
        message: {
            required: true,
            minLength: 10,
            maxLength: 500,
            message: {
                required: 'Message is required',
                minLength: 'Message must be at least 10 characters',
                maxLength: 'Message cannot exceed 500 characters'
            }
        },
        gender: {
            required: true,
            message: {
                required: 'Please select your gender'
            }
        },
        file: {
            required: true,
            message: {
                required: 'Please upload a file'
            }
        },
        url: {
            required: true,
            pattern: /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_\+.~#?&=]*)$/,
            message: {
                required: 'URL is required',
                pattern: 'Please enter a valid URL (starting with http:// or https://)'
            }
        },
        time: {
            required: true,
            message: {
                required: 'Time is required'
            }
        },
        date: {
            required: true,
            message: {
                required: 'Date is required'
            }
        },
        country: {
            required: true,
            message: {
                required: 'Please select a country'
            }
        },
        search: {
            required: true,
            minLength: 3,
            message: {
                required: 'Search field is required',
                minLength: 'Search must be at least 3 characters'
            }
        }
    }), []);

    // Optimized validation function
    const validateField = useCallback((name, value) => {
        const rule = validationRules[name];
        if (!rule) return '';

        // Required validation
        if (rule.required) {
            if (!value || (typeof value === 'string' && !value.trim())) {
                return rule.message.required;
            }
        }

        // Skip other validations if field is empty and not required
        if (!value || (typeof value === 'string' && !value.trim())) {
            return '';
        }

        // String validations
        if (typeof value === 'string') {
            // Min length validation
            if (rule.minLength && value.trim().length < rule.minLength) {
                return rule.message.minLength;
            }

            // Max length validation
            if (rule.maxLength && value.trim().length > rule.maxLength) {
                return rule.message.maxLength;
            }

            // Pattern validation
            if (rule.pattern && !rule.pattern.test(value.trim())) {
                return rule.message.pattern;
            }
        }

        // Match validation (for password confirmation)
        if (rule.match && value !== formData[rule.match]) {
            return rule.message.match;
        }

        return '';
    }, [validationRules, formData]);

    // Validate all fields
    const validateAllFields = useCallback(() => {
        const newErrors = {};
        let isValid = true;

        Object.keys(validationRules).forEach(field => {
            const error = validateField(field, formData[field]);
            if (error) {
                newErrors[field] = error;
                isValid = false;
            }
        });

        setErrors(newErrors);
        return isValid;
    }, [formData, validateField, validationRules]);

    // Optimized change handler with real-time validation
    const handleChange = useCallback((e) => {
        const { name, type, value, files } = e.target;
        const newValue = type === 'file' ? files[0] : value;

        // Update form data
        setFormData(prevData => ({
            ...prevData,
            [name]: newValue
        }));

        // Mark field as touched
        setTouched(prevTouched => ({
            ...prevTouched,
            [name]: true
        }));

        // Real-time validation for touched fields
        if (touched[name] || errors[name]) {
            const fieldError = validateField(name, newValue);
            setErrors(prevErrors => ({
                ...prevErrors,
                [name]: fieldError
            }));
        }
    }, [touched, errors, validateField]);

    // Handle blur for validation
    const handleBlur = useCallback((e) => {
        const { name } = e.target;
        setTouched(prevTouched => ({
            ...prevTouched,
            [name]: true
        }));

        const fieldError = validateField(name, formData[name]);
        setErrors(prevErrors => ({
            ...prevErrors,
            [name]: fieldError
        }));
    }, [formData, validateField]);

    // Optimized submit handler
    const handleSubmit = useCallback(async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Mark all fields as touched
        const allTouched = {};
        Object.keys(validationRules).forEach(field => {
            allTouched[field] = true;
        });
        setTouched(allTouched);

        // Validate all fields
        const isValid = validateAllFields();

        if (!isValid) {
            setIsSubmitting(false);
            // Log validation errors to console in red
            console.log('%cForm Validation Errors:', 'color: red; font-weight: bold; font-size: 16px;');
            Object.entries(errors).forEach(([field, error]) => {
                if (error) {
                    console.log(`%c${field}: ${error}`, 'color: red; font-weight: bold;');
                }
            });
            
            // Focus on first error field
            const firstErrorField = Object.keys(errors).find(field => errors[field]);
            if (firstErrorField) {
                const errorElement = document.getElementById(firstErrorField);
                if (errorElement) {
                    errorElement.focus();
                    errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            }
            return;
        }

        try {
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 1000));
            
            setIsSubmitted(true);
            console.log('%cForm submitted successfully!', 'color: green; font-weight: bold; font-size: 16px;');
            console.log('Form Data:', formData);
            
            // Reset form after successful submission
            setTimeout(() => {
                setFormData({
                    fname: '',
                    lname: '',
                    password: '',
                    rpassword: '',
                    email: '',
                    mobile: '',
                    message: '',
                    color: '#000000',
                    range: '50',
                    phone: '',
                    file: null,
                    search: '',
                    url: '',
                    time: '',
                    date: '',
                    country: '',
                    gender: ''
                });
                setErrors({});
                setTouched({});
                setIsSubmitted(false);
            }, 3000);
            
        } catch (error) {
            console.error('%cSubmission failed:', 'color: red; font-weight: bold;', error);
        } finally {
            setIsSubmitting(false);
        }
    }, [formData, validateAllFields, errors, validationRules]);

    // Enhanced form styles with error states
    const getInputStyle = useCallback((fieldName) => {
        const hasError = errors[fieldName] && touched[fieldName];
        return {
            ...formStyles.input,
            borderColor: hasError ? '#dc3545' : '#ddd',
            boxShadow: hasError ? '0 0 0 0.2rem rgba(220, 53, 69, 0.25)' : 'none'
        };
    }, [errors, touched]);

    const getSubmitButtonStyle = useMemo(() => ({
        ...formStyles.submitBtn,
        backgroundColor: isSubmitting ? '#6c757d' : '#007bff',
        cursor: isSubmitting ? 'not-allowed' : 'pointer',
        opacity: isSubmitting ? 0.6 : 1
    }), [isSubmitting]);

    return (
        <>
            <form className='form-container' style={formStyles.container} onSubmit={handleSubmit} noValidate>
                <h2 style={formStyles.title}>User Registration Form</h2>
                
                {/* First Name */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('fname')}
                        placeholder="Enter your first name"
                    />
                    {errors.fname && touched.fname && (
                        <span style={formStyles.error}>{errors.fname}</span>
                    )}
                </div>

                {/* Last Name */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('lname')}
                        placeholder="Enter your last name"
                    />
                    {errors.lname && touched.lname && (
                        <span style={formStyles.error}>{errors.lname}</span>
                    )}
                </div>

                {/* Password */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('password')}
                        placeholder="Enter your password"
                    />
                    {errors.password && touched.password && (
                        <span style={formStyles.error}>{errors.password}</span>
                    )}
                </div>

                {/* Retype Password */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('rpassword')}
                        placeholder="Confirm your password"
                    />
                    {errors.rpassword && touched.rpassword && (
                        <span style={formStyles.error}>{errors.rpassword}</span>
                    )}
                </div>

                {/* Email */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('email')}
                        placeholder="Enter your email address"
                    />
                    {errors.email && touched.email && (
                        <span style={formStyles.error}>{errors.email}</span>
                    )}
                </div>

                {/* Mobile */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='mobile' style={formStyles.label}>
                        Mobile <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='tel' 
                        id='mobile' 
                        name='mobile' 
                        value={formData.mobile} 
                        onChange={handleChange}
                        onBlur={handleBlur}
                        style={getInputStyle('mobile')}
                        placeholder="Enter your mobile number"
                    />
                    {errors.mobile && touched.mobile && (
                        <span style={formStyles.error}>{errors.mobile}</span>
                    )}
                </div>

                {/* Phone */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='phone' style={formStyles.label}>
                        Phone Number <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='tel' 
                        id='phone' 
                        name='phone' 
                        value={formData.phone} 
                        onChange={handleChange}
                        onBlur={handleBlur}
                        style={getInputStyle('phone')}
                        placeholder="Enter your phone number"
                    />
                    {errors.phone && touched.phone && (
                        <span style={formStyles.error}>{errors.phone}</span>
                    )}
                </div>

                {/* Message */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('message')}
                        placeholder="Enter your message (minimum 10 characters)"
                        rows="4"
                    />
                    {errors.message && touched.message && (
                        <span style={formStyles.error}>{errors.message}</span>
                    )}
                </div>

                {/* Gender */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' style={formStyles.label}>
                        Gender <span style={formStyles.required}>*</span>
                    </label>
                    <div style={formStyles.radioGroup}>
                        <label style={formStyles.radioLabel}>
                            <input 
                                type='radio' 
                                name='gender' 
                                value='male' 
                                checked={formData.gender === 'male'}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={formStyles.radio}
                            />
                            Male
                        </label>
                        <label style={formStyles.radioLabel}>
                            <input 
                                type='radio' 
                                name='gender' 
                                value='female' 
                                checked={formData.gender === 'female'}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={formStyles.radio}
                            />
                            Female
                        </label>
                        <label style={formStyles.radioLabel}>
                            <input 
                                type='radio' 
                                name='gender' 
                                value='other' 
                                checked={formData.gender === 'other'}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={formStyles.radio}
                            />
                            Other
                        </label>
                    </div>
                    {errors.gender && touched.gender && (
                        <span style={formStyles.error}>{errors.gender}</span>
                    )}
                </div>

                {/* File Upload */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('file')}
                        accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                    />
                    {errors.file && touched.file && (
                        <span style={formStyles.error}>{errors.file}</span>
                    )}
                </div>

                {/* Color Picker */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='color' style={formStyles.label}>
                        Color Picker <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='color' 
                        id='color' 
                        name='color' 
                        value={formData.color} 
                        onChange={handleChange}
                        style={formStyles.input}
                    />
                </div>

                {/* Range */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='range' style={formStyles.label}>
                        Select the Range: {formData.range} <span style={formStyles.required}>*</span>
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

                {/* Search */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='search' style={formStyles.label}>
                        Search <span style={formStyles.required}>*</span>
                    </label>
                    <input 
                        className='input' 
                        type='search' 
                        id='search' 
                        name='search' 
                        value={formData.search} 
                        onChange={handleChange}
                        onBlur={handleBlur}
                        style={getInputStyle('search')}
                        placeholder="Enter search term"
                    />
                    {errors.search && touched.search && (
                        <span style={formStyles.error}>{errors.search}</span>
                    )}
                </div>

                {/* URL */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('url')}
                        placeholder="https://example.com"
                    />
                    {errors.url && touched.url && (
                        <span style={formStyles.error}>{errors.url}</span>
                    )}
                </div>

                {/* Time */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('time')}
                    />
                    {errors.time && touched.time && (
                        <span style={formStyles.error}>{errors.time}</span>
                    )}
                </div>

                {/* Date */}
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
                        onBlur={handleBlur}
                        style={getInputStyle('date')}
                    />
                    {errors.date && touched.date && (
                        <span style={formStyles.error}>{errors.date}</span>
                    )}
                </div>

                {/* Country */}
                <div className='form-group' style={formStyles.group}>
                    <label className='label' htmlFor='country' style={formStyles.label}>
                        Country <span style={formStyles.required}>*</span>
                    </label>
                    <select 
                        id="country" 
                        name="country" 
                        value={formData.country} 
                        onChange={handleChange}
                        onBlur={handleBlur}
                        style={getInputStyle('country')}
                    >
                        <option value="">Select Country</option>
                        <option value="india">India</option>
                        <option value="japan">Japan</option>
                        <option value="usa">USA</option>
                        <option value="singapore">Singapore</option>
                    </select>
                    {errors.country && touched.country && (
                        <span style={formStyles.error}>{errors.country}</span>
                    )}
                </div>

                {/* Submit Button */}
                <button 
                    type="submit" 
                    style={getSubmitButtonStyle}
                    disabled={isSubmitting}
                >
                    {isSubmitting ? 'Submitting...' : 'Submit Form'}
                </button>

                {/* Success Message */}
                {isSubmitted && (
                    <div style={formStyles.submittedData}>
                        <h3 style={{ color: '#155724', marginBottom: '15px' }}>
                            ✅ Form Submitted Successfully!
                        </h3>
                        <p style={{ color: '#155724' }}>
                            Thank you for your submission. Your data has been processed successfully.
                        </p>
                    </div>
                )}
            </form>
        </>
    );
}

export default FormData;
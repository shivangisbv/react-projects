import React, { useState } from 'react';

function ValidatedForm() {
  // State to store form data
  const [formData, setFormData] = useState({
    fname: '',
    lname: '',
    password: '',
    rpassword: '',
    email: '',
    phone: '',
    mobile: '',
    message: '',
    gender: '',
    file: null,
    color: '#000000',
    range: '50',
    search: '',
    url: '',
    time: '',
    date: '',
    country: ''
  });

  // State to store validation errors
  const [errors, setErrors] = useState({});
  
  // State to show submitted data
  const [submittedData, setSubmittedData] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, files } = e.target;
    
    if (type === 'file') {
      setFormData(prev => ({
        ...prev,
        [name]: files[0]
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }));
    }
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  // Validation functions
  const validateEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const validatePhone = (phone) => {
    const phoneRegex = /^\+?[\d\s-()]{10,}$/;
    return phoneRegex.test(phone);
  };

  const validatePassword = (password) => {
    return password.length >= 8;
  };

  const validateURL = (url) => {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  };

  // Main validation function
  const validateForm = () => {
    const newErrors = {};

    // Required field validation
    if (!formData.fname.trim()) newErrors.fname = 'First name is required';
    if (!formData.lname.trim()) newErrors.lname = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.password) newErrors.password = 'Password is required';
    if (!formData.rpassword) newErrors.rpassword = 'Please confirm your password';
    if (!formData.gender) newErrors.gender = 'Please select gender';
    if (!formData.country) newErrors.country = 'Please select country';

    // Format validation
    if (formData.email && !validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (formData.phone && !validatePhone(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number';
    }

    if (formData.mobile && !validatePhone(formData.mobile)) {
      newErrors.mobile = 'Please enter a valid mobile number';
    }

    if (formData.password && !validatePassword(formData.password)) {
      newErrors.password = 'Password must be at least 8 characters long';
    }

    if (formData.password !== formData.rpassword) {
      newErrors.rpassword = 'Passwords do not match';
    }

    if (formData.url && formData.url.trim() && !validateURL(formData.url)) {
      newErrors.url = 'Please enter a valid URL';
    }

    return newErrors;
  };

  // Handle form submission
  const handleSubmit = () => {
    const validationErrors = validateForm();
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // If validation passes, show submitted data
    setSubmittedData(formData);
    setErrors({});
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <div style={formStyles.container}>
        <h2 style={formStyles.title}>User Registration Form</h2>
        
        {/* First Name */}
        <div style={formStyles.group}>
          <label htmlFor="fname" style={formStyles.label}>
            First Name <span style={formStyles.required}>*</span>
          </label>
          <input
            type="text"
            id="fname"
            name="fname"
            value={formData.fname}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.fname ? '#dc3545' : '#ddd'}}
            placeholder="Enter your first name"
          />
          {errors.fname && <span style={formStyles.error}>{errors.fname}</span>}
        </div>

        {/* Last Name */}
        <div style={formStyles.group}>
          <label htmlFor="lname" style={formStyles.label}>
            Last Name <span style={formStyles.required}>*</span>
          </label>
          <input
            type="text"
            id="lname"
            name="lname"
            value={formData.lname}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.lname ? '#dc3545' : '#ddd'}}
            placeholder="Enter your last name"
          />
          {errors.lname && <span style={formStyles.error}>{errors.lname}</span>}
        </div>

        {/* Email */}
        <div style={formStyles.group}>
          <label htmlFor="email" style={formStyles.label}>
            Email <span style={formStyles.required}>*</span>
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.email ? '#dc3545' : '#ddd'}}
            placeholder="example@email.com"
          />
          {errors.email && <span style={formStyles.error}>{errors.email}</span>}
        </div>

        {/* Password */}
        <div style={formStyles.group}>
          <label htmlFor="password" style={formStyles.label}>
            Password <span style={formStyles.required}>*</span>
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.password ? '#dc3545' : '#ddd'}}
            placeholder="Enter password (min 8 characters)"
          />
          {errors.password && <span style={formStyles.error}>{errors.password}</span>}
        </div>

        {/* Confirm Password */}
        <div style={formStyles.group}>
          <label htmlFor="rpassword" style={formStyles.label}>
            Confirm Password <span style={formStyles.required}>*</span>
          </label>
          <input
            type="password"
            id="rpassword"
            name="rpassword"
            value={formData.rpassword}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.rpassword ? '#dc3545' : '#ddd'}}
            placeholder="Retype your password"
          />
          {errors.rpassword && <span style={formStyles.error}>{errors.rpassword}</span>}
        </div>

        {/* Phone */}
        <div style={formStyles.group}>
          <label htmlFor="phone" style={formStyles.label}>Phone Number</label>
          <input
            type="tel"
            id="phone"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.phone ? '#dc3545' : '#ddd'}}
            placeholder="+1 234 567 8900"
          />
          {errors.phone && <span style={formStyles.error}>{errors.phone}</span>}
        </div>

        {/* Mobile */}
        <div style={formStyles.group}>
          <label htmlFor="mobile" style={formStyles.label}>Mobile Number</label>
          <input
            type="tel"
            id="mobile"
            name="mobile"
            value={formData.mobile}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.mobile ? '#dc3545' : '#ddd'}}
            placeholder="+1 234 567 8900"
          />
          {errors.mobile && <span style={formStyles.error}>{errors.mobile}</span>}
        </div>

        {/* Gender */}
        <div style={formStyles.group}>
          <label style={formStyles.label}>
            Gender <span style={formStyles.required}>*</span>
          </label>
          <div style={formStyles.radioGroup}>
            <label style={formStyles.radioLabel}>
              <input
                type="radio"
                name="gender"
                value="male"
                checked={formData.gender === 'male'}
                onChange={handleChange}
                style={formStyles.radio}
              />
              Male
            </label>
            <label style={formStyles.radioLabel}>
              <input
                type="radio"
                name="gender"
                value="female"
                checked={formData.gender === 'female'}
                onChange={handleChange}
                style={formStyles.radio}
              />
              Female
            </label>
            <label style={formStyles.radioLabel}>
              <input
                type="radio"
                name="gender"
                value="other"
                checked={formData.gender === 'other'}
                onChange={handleChange}
                style={formStyles.radio}
              />
              Other
            </label>
          </div>
          {errors.gender && <span style={formStyles.error}>{errors.gender}</span>}
        </div>

        {/* Country */}
        <div style={formStyles.group}>
          <label htmlFor="country" style={formStyles.label}>
            Country <span style={formStyles.required}>*</span>
          </label>
          <select
            id="country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.country ? '#dc3545' : '#ddd'}}
          >
            <option value="">Select Country</option>
            <option value="india">India</option>
            <option value="japan">Japan</option>
            <option value="usa">USA</option>
            <option value="singapore">Singapore</option>
          </select>
          {errors.country && <span style={formStyles.error}>{errors.country}</span>}
        </div>

        {/* Message */}
        <div style={formStyles.group}>
          <label htmlFor="message" style={formStyles.label}>Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            style={{...formStyles.input, minHeight: '100px', resize: 'vertical'}}
            placeholder="Enter your message here..."
          />
        </div>

        {/* File Upload */}
        <div style={formStyles.group}>
          <label htmlFor="file" style={formStyles.label}>Profile Picture / Document</label>
          <input
            type="file"
            id="file"
            name="file"
            onChange={handleChange}
            style={formStyles.input}
            accept="image/*,.pdf,.doc,.docx"
          />
        </div>

        {/* Color Picker */}
        <div style={formStyles.group}>
          <label htmlFor="color" style={formStyles.label}>Favorite Color</label>
          <input
            type="color"
            id="color"
            name="color"
            value={formData.color}
            onChange={handleChange}
            style={{...formStyles.input, height: '50px', padding: '5px'}}
          />
        </div>

        {/* Range */}
        <div style={formStyles.group}>
          <label htmlFor="range" style={formStyles.label}>
            Experience Level: {formData.range}%
          </label>
          <input
            type="range"
            id="range"
            name="range"
            value={formData.range}
            onChange={handleChange}
            min="0"
            max="100"
            style={{...formStyles.input, padding: '10px'}}
          />
        </div>

        {/* Search */}
        <div style={formStyles.group}>
          <label htmlFor="search" style={formStyles.label}>Search Keywords</label>
          <input
            type="search"
            id="search"
            name="search"
            value={formData.search}
            onChange={handleChange}
            style={formStyles.input}
            placeholder="Search..."
          />
        </div>

        {/* URL */}
        <div style={formStyles.group}>
          <label htmlFor="url" style={formStyles.label}>Website/Portfolio URL</label>
          <input
            type="url"
            id="url"
            name="url"
            value={formData.url}
            onChange={handleChange}
            style={{...formStyles.input, borderColor: errors.url ? '#dc3545' : '#ddd'}}
            placeholder="https://example.com"
          />
          {errors.url && <span style={formStyles.error}>{errors.url}</span>}
        </div>

        {/* Time */}
        <div style={formStyles.group}>
          <label htmlFor="time" style={formStyles.label}>Preferred Contact Time</label>
          <input
            type="time"
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            style={formStyles.input}
          />
        </div>

        {/* Date */}
        <div style={formStyles.group}>
          <label htmlFor="date" style={formStyles.label}>Date of Birth</label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            style={formStyles.input}
          />
        </div>

        {/* Submit Button */}
        <button type="button" onClick={handleSubmit} style={formStyles.submitBtn}>
          Submit Form
        </button>
      </div>

      {/* Display submitted data */}
      {submittedData && (
        <div style={formStyles.submittedData}>
          <h3>Form Submitted Successfully!</h3>
          <div style={formStyles.dataDisplay}>
            <h4>Submitted Data:</h4>
            {Object.entries(submittedData).map(([key, value]) => (
              <div key={key} style={formStyles.dataItem}>
                <strong>{key.charAt(0).toUpperCase() + key.slice(1)}:</strong>{' '}
                {key === 'file' ? (value ? value.name : 'No file selected') : 
                 typeof value === 'string' ? value || 'Not provided' : String(value)}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Styles object
const formStyles = {
  container: {
    backgroundColor: '#f9f9f9',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
    fontSize: '24px'
  },
  group: {
    marginBottom: '20px'
  },
  label: {
    display: 'block',
    marginBottom: '8px',
    fontWeight: 'bold',
    color: '#333',
    fontSize: '14px'
  },
  required: {
    color: '#dc3545',
    fontSize: '16px'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '5px',
    fontSize: '14px',
    transition: 'border-color 0.3s ease',
    boxSizing: 'border-box'
  },
  radioGroup: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap'
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'normal',
    cursor: 'pointer'
  },
  radio: {
    marginRight: '8px',
    width: 'auto'
  },
  error: {
    color: '#dc3545',
    fontSize: '12px',
    marginTop: '5px',
    display: 'block'
  },
  submitBtn: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '15px 30px',
    border: 'none',
    borderRadius: '5px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    width: '100%',
    transition: 'background-color 0.3s ease'
  },
  submittedData: {
    backgroundColor: '#d4edda',
    border: '1px solid #c3e6cb',
    borderRadius: '5px',
    padding: '20px',
    marginTop: '20px'
  },
  dataDisplay: {
    marginTop: '15px'
  },
  dataItem: {
    padding: '5px 0',
    borderBottom: '1px solid #eee'
  }
};

export default ValidatedForm;
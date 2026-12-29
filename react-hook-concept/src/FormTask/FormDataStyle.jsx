export const formStyles = {
  container: {
    backgroundColor: '#f9f9f9',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
    marginBottom: '20px',
    maxWidth: '800px',
    margin: '20px auto'
  },
  title: {
    textAlign: 'center',
    color: '#333',
    marginBottom: '30px',
    fontSize: '24px',
    fontWeight: 'bold'
  },
  group: {
    marginBottom: '20px',
    position: 'relative'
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
    fontSize: '16px',
    fontWeight: 'bold'
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #ddd',
    borderRadius: '5px',
    fontSize: '14px',
    transition: 'all 0.3s ease',
    boxSizing: 'border-box',
    backgroundColor: '#fff'
  },
  inputFocus: {
    borderColor: '#007bff',
    boxShadow: '0 0 0 0.2rem rgba(0, 123, 255, 0.25)',
    outline: 'none'
  },
  inputError: {
    borderColor: '#dc3545',
    boxShadow: '0 0 0 0.2rem rgba(220, 53, 69, 0.25)',
    backgroundColor: '#fff5f5'
  },
  inputValid: {
    borderColor: '#28a745',
    boxShadow: '0 0 0 0.2rem rgba(40, 167, 69, 0.25)'
  },
  radioGroup: {
    display: 'flex',
    gap: '15px',
    flexWrap: 'wrap',
    marginTop: '8px'
  },
  radioLabel: {
    display: 'flex',
    alignItems: 'center',
    fontWeight: 'normal',
    cursor: 'pointer',
    padding: '8px 12px',
    borderRadius: '5px',
    transition: 'background-color 0.3s ease',
    border: '2px solid transparent'
  },
  radioLabelHover: {
    backgroundColor: '#f8f9fa'
  },
  radio: {
    marginRight: '8px',
    width: 'auto',
    transform: 'scale(1.2)'
  },
  error: {
    color: '#dc3545',
    fontSize: '12px',
    marginTop: '5px',
    display: 'block',
    fontWeight: 'bold',
    lineHeight: '1.4',
    padding: '4px 0'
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
    transition: 'all 0.3s ease',
    marginTop: '20px',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  submitBtnHover: {
    backgroundColor: '#0056b3',
    transform: 'translateY(-2px)',
    boxShadow: '0 6px 12px rgba(0, 123, 255, 0.3)'
  },
  submit
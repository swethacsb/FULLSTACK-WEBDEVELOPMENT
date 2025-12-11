import React from 'react';

const BloodDonorForm = () => {
  const styles = {
    page: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#fff5f5',
    },
    container: {
      width: '500px',
      padding: '30px',
      border: '1px solid #b71c1c',
      borderRadius: '8px',
      fontFamily: 'Roboto, Arial, sans-serif',
      backgroundColor: '#ffffff',
      boxShadow: '0 4px 12px rgba(183,28,28,0.2)',
    },
    heading: {
      textAlign: 'center',
      marginBottom: '25px',
      color: '#b71c1c',
      fontWeight: '600',
      fontSize: '22px',
    },
    formGroup: { marginBottom: '18px' },
    label: {
      display: 'block',
      marginBottom: '6px',
      color: '#8B0000',
      fontSize: '14px',
      fontWeight: '500',
    },
    input: {
      width: '100%',
      padding: '10px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      fontSize: '14px',
    },
    select: {
      width: '100%',
      padding: '10px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      fontSize: '14px',
    },
    textarea: {
      width: '100%',
      height: '100px',
      padding: '10px',
      borderRadius: '5px',
      border: '1px solid #ccc',
      fontSize: '14px',
    },
    checkboxGroup: {
      display: 'flex',
      flexDirection: 'column',
      gap: '8px',
      fontSize: '14px',
    },
    button: {
      width: '100%',
      padding: '12px',
      backgroundColor: '#b71c1c',
      color: '#fff',
      border: 'none',
      borderRadius: '5px',
      cursor: 'pointer',
      fontWeight: '600',
      fontSize: '15px',
      transition: 'background-color 0.3s',
    },
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    alert("Form submitted successfully!");
  };

  return (
    <div style={styles.page}>
      <form style={styles.container} onSubmit={handleSubmit}>
        <h2 style={styles.heading}>Blood Donor Registration</h2>

        <div style={styles.formGroup}>
          <label style={styles.label}>Full Name</label>
          <input type="text" style={styles.input} required />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Age</label>
          <input type="number" style={styles.input} required min="18" max="65" />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Gender</label>
          <div>
            <input type="radio" name="gender" value="male" /> Male
            <input type="radio" name="gender" value="female" style={{ marginLeft: '15px' }} /> Female
            <input type="radio" name="gender" value="other" style={{ marginLeft: '15px' }} /> Other
          </div>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Blood Group</label>
          <select style={styles.select} required>
            <option value="">Select</option>
            <option>A+</option>
            <option>A−</option>
            <option>B+</option>
            <option>B−</option>
            <option>AB+</option>
            <option>AB−</option>
            <option>O+</option>
            <option>O−</option>
          </select>
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Phone Number</label>
          <input type="tel" style={styles.input} required />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Email Address</label>
          <input type="email" style={styles.input} />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Address</label>
          <textarea style={styles.textarea} required />
        </div>

        <div style={styles.formGroup}>
          <label style={styles.label}>Last Donation Date</label>
          <input type="date" style={styles.input} />
        </div>

        {/* ✅ Added Checkbox Section */}
        <div style={styles.formGroup}>
          <label style={styles.label}>Eligibility Confirmation</label>
          <div style={styles.checkboxGroup}>
            <label>
              <input type="checkbox" /> I am not currently sick or under medication
            </label>
            <label>
              <input type="checkbox" /> I have not donated blood in the past 3 months
            </label>
            <label>
              <input type="checkbox" /> I weigh more than 50 kg
            </label>
            <label>
              <input type="checkbox" /> Willing to donate blood when required
            </label>
          </div>
        </div>

        <button type="submit" style={styles.button}>Register</button>
      </form>
    </div>
  );
};

export default BloodDonorForm;

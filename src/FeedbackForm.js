// src/FeedbackForm.js
import React, { useState } from 'react';
import './FeedbackForm.css'; // Import the CSS file

const FeedbackForm = () => {
  // 1. STATE MANAGEMENT
  const [formData, setFormData] = useState({
    name: '',
    courseRating: '',
    comments: '',
    attachment: null, // Stores the File object
  });

  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  // 2. INPUT CHANGE HANDLERS
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    // Get the first selected file
    const file = e.target.files[0];
    setFormData((prev) => ({
      ...prev,
      attachment: file,
    }));
  };

  // 3. VALIDATION LOGIC
  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required.';
    }

    if (!formData.courseRating) {
      newErrors.courseRating = 'Course rating is required.';
    } else if (isNaN(formData.courseRating) || formData.courseRating < 1 || formData.courseRating > 5) {
      newErrors.courseRating = 'Rating must be between 1 and 5.';
    }

    if (!formData.comments.trim()) {
      newErrors.comments = 'Comments are required.';
    }

    setErrors(newErrors);
    // Return true if the errors object is empty
    return Object.keys(newErrors).length === 0;
  };

  // 4. SUBMISSION HANDLER
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validate()) {
      // Input validation passed
      setIsSubmitted(true);

      // Log Form Data to Console (including file metadata)
      const dataToLog = {
        name: formData.name,
        courseRating: formData.courseRating,
        comments: formData.comments,
        attachmentDetails: formData.attachment
          ? {
              fileName: formData.attachment.name,
              fileSize: `${(formData.attachment.size / 1024).toFixed(2)} KB`,
              fileType: formData.attachment.type,
            }
          : 'No file attached',
      };
      
      console.log('✅ Form Data Submitted Successfully:', dataToLog);

      // In a real application, you would send dataToLog to a server here
      // Example: axios.post('/api/feedback', dataToLog);
    } else {
      console.log('❌ Form validation failed.');
    }
  };

  // 5. RENDER LOGIC
  return (
    <div className="feedback-container">
      <h2>Student Feedback Form</h2>
      {/* Display Success Message */}
      {isSubmitted ? (
        <div className="success-message">
          🎉 Thank you, **{formData.name}**! Your feedback has been successfully submitted.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="feedback-form">
          {/* Name Field */}
          <div className="form-group">
            <label htmlFor="name">Full Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          {/* Course Rating Field */}
          <div className="form-group">
            <label htmlFor="courseRating">Course Rating (1-5):</label>
            <input
              type="number"
              id="courseRating"
              name="courseRating"
              min="1"
              max="5"
              value={formData.courseRating}
              onChange={handleChange}
            />
            {errors.courseRating && <p className="error-text">{errors.courseRating}</p>}
          </div>

          {/* Comments Field */}
          <div className="form-group">
            <label htmlFor="comments">Comments:</label>
            <textarea
              id="comments"
              name="comments"
              rows="4"
              value={formData.comments}
              onChange={handleChange}
            ></textarea>
            {errors.comments && <p className="error-text">{errors.comments}</p>}
          </div>

          {/* File Upload Field */}
          <div className="form-group">
            <label htmlFor="attachment">Upload File (Optional):</label>
            <input
              type="file"
              id="attachment"
              name="attachment"
              onChange={handleFileChange}
            />
            {formData.attachment && (
              <p className="file-info">Selected: **{formData.attachment.name}**</p>
            )}
          </div>

          <button type="submit" className="submit-button">Submit Feedback</button>
        </form>
      )}
    </div>
  );
};

export default FeedbackForm;
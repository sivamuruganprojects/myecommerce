import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import "../css/login.css"; // reuse existing styles

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setSubmitStatus({
        type: "error",
        message: "Please fill in all required fields."
      });
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitStatus({
        type: "error",
        message: "Please enter a valid email address."
      });
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await axiosInstance.post(
        "/contact",
        formData,
        {
          headers: {
            "Content-Type": "application/json"
          },
          timeout: 10000 // 10 second timeout
        }
      );

      setSubmitStatus({
        type: "success",
        message: "Thank you for your message! We'll get back to you soon."
      });

      // Reset form after successful submission
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: ""
      });

    } catch (error) {
      console.error("Contact form submission error:", error);

      let errorMessage = "Sorry, there was an error sending your message. Please try again.";

      if (error.response) {
        // Server responded with error
        errorMessage = error.response.data?.message || error.response.data?.detail || errorMessage;
      } else if (error.request) {
        // Network error
        errorMessage = "Network error. Please check your connection and try again.";
      }

      setSubmitStatus({
        type: "error",
        message: errorMessage
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login">
        <h2>Contact Us</h2>

        {submitStatus && (
          <div className={`message ${submitStatus.type === 'success' ? 'success' : 'error'}`}>
            {submitStatus.message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="text_area">
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your Name *"
              className="text_input"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="text_area">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Your Email *"
              className="text_input"
              required
              disabled={isSubmitting}
            />
          </div>

          <div className="text_area">
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleInputChange}
              placeholder="Subject"
              className="text_input"
              disabled={isSubmitting}
            />
          </div>

          <div className="text_area">
            <textarea
              name="message"
              value={formData.message}
              onChange={handleInputChange}
              placeholder="Your Message *"
              className="text_input"
              rows="5"
              required
              disabled={isSubmitting}
              style={{ resize: 'vertical', minHeight: '100px' }}
            />
          </div>

          <input
            type="submit"
            value={isSubmitting ? "SENDING..." : "SEND MESSAGE"}
            className="btn"
            disabled={isSubmitting}
          />
        </form>

        <Link className="link" to="/">
          Back to Home
        </Link>
      </div>
    </div>
  );
}
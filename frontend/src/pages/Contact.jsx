import React, { useState } from "react";
import axiosInstance from "../utils/axiosInstance";
import { Link } from "react-router-dom";
import "../css/login.css";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitMessage("");

    // Client-side validation
    if (!formData.name.trim() || !formData.email.trim() || !formData.subject.trim() || !formData.message.trim()) {
      setSubmitMessage("Please fill in all fields.");
      setIsSubmitting(false);
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      setSubmitMessage("Please enter a valid email address.");
      setIsSubmitting(false);
      return;
    }

    try {
      const response = await axiosInstance.post(
        "/contact/",
        formData,
        { headers: { "Content-Type": "application/json" } }
      );

      if (response.data.success) {
        setSubmitMessage("Thank you for your message! We'll get back to you soon.");
        setFormData({
          name: "",
          email: "",
          subject: "",
          message: ""
        });
      } else {
        setSubmitMessage("Failed to submit your message. Please try again.");
      }
    } catch (error) {
      console.error("Contact form error:", error.response?.data || error.message);
      if (error.response?.data?.detail) {
        setSubmitMessage(`Error: ${error.response.data.detail}`);
      } else {
        setSubmitMessage("Failed to submit your message. Please try again.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div className="login">
        <h4>Contact Us</h4>
        {submitMessage && (
          <div style={{
            marginBottom: "20px",
            padding: "10px",
            borderRadius: "5px",
            backgroundColor: submitMessage.includes("Thank you") ? "#d4edda" : "#f8d7da",
            color: submitMessage.includes("Thank you") ? "#155724" : "#721c24",
            border: submitMessage.includes("Thank you") ? "1px solid #c3e6cb" : "1px solid #f5c6cb"
          }}>
            {submitMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="text_area">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="text_input"
              required
            />
          </div>

          <div className="text_area">
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="text_input"
              required
            />
          </div>

          <div className="text_area">
            <input
              type="text"
              name="subject"
              placeholder="Subject"
              value={formData.subject}
              onChange={handleChange}
              className="text_input"
              required
            />
          </div>

          <div className="text_area" style={{ height: "120px" }}>
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              className="text_input"
              style={{
                height: "90px",
                resize: "vertical",
                marginTop: "15px"
              }}
              required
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
          Back to Login
        </Link>
      </div>
    </div>
  );
}
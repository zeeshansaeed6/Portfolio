import { handleEmailClick } from "./utils/email";
import "./styles/Contact.css";

const Contact = () => (
  <footer className="contact-section section-container" id="contact">
    <h2>Have a role or a project in mind? Write to me.</h2>
    <a
      href="mailto:saeedzeeshan2003@gmail.com"
      data-cursor="disable"
      className="contact-email"
      onClick={(e) => handleEmailClick(e)}
    >
      saeedzeeshan2003@gmail.com
    </a>
    <div className="contact-row">
      <ul>
        <li>
          <a href="/Zeeshan_Resume.pdf" target="_blank" rel="noopener noreferrer" data-cursor="disable">
            Resume
          </a>
        </li>
        <li>
          <a href="https://github.com/zeeshansaeed6" target="_blank" rel="noopener noreferrer" data-cursor="disable">
            GitHub
          </a>
        </li>
        <li>
          <a href="https://www.linkedin.com/in/zeeshan-saeed0609" target="_blank" rel="noopener noreferrer" data-cursor="disable">
            LinkedIn
          </a>
        </li>
        <li>
          <a href="https://leetcode.com/u/zeeshansaeed06/" target="_blank" rel="noopener noreferrer" data-cursor="disable">
            LeetCode
          </a>
        </li>
      </ul>
      <p>
        Zeeshan Saeed, Hyderabad, India
        <br />© 2026
      </p>
    </div>
  </footer>
);

export default Contact;

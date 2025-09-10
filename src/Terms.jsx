import React from "react";
import "./App.css";

function Terms() {
  return (
    <div className="terms-container">
      <h1>TagQQ – Terms and Conditions</h1>
      <hr className="divider" />
      <p>
        Welcome to <strong>TagQQ</strong>, an emergency-first digital identity and QR platform
        operated by <strong>Xtown</strong> ("Company", "we", "our", "us"). By downloading,
        accessing, or using the TagQQ app or services, you ("User", "you", "your") agree to
        these Terms and Conditions.
      </p>

      <h2>1. Acceptance of Terms</h2>
      <p>
        By creating an account or scanning/activating a TagQQ QR code, you confirm that you
        have read, understood, and agreed to these Terms. If you do not agree, please do not
        use the app.
      </p>

      <h2>2. Services Provided</h2>
      <ul>
        <li>
          TagQQ allows users to store and share limited emergency information (such as name,
          blood group, medical details, and emergency contacts).
        </li>
        <li>
          When someone scans your QR code, only consent-based information will be displayed.
        </li>
        <li>
          The app may send instant alerts (SMS/WhatsApp/Email) to your registered emergency
          contacts.
        </li>
      </ul>

      <h2>3. User Responsibilities</h2>
      <ul>
        <li>You must provide accurate and up-to-date information in your profile.</li>
        <li>You are responsible for keeping your login credentials secure.</li>
        <li>You shall not misuse the app for fraudulent, abusive, or illegal purposes.</li>
      </ul>

      <h2>4. Data Privacy</h2>
      <p>
        Your information is stored securely and shared only during authorized scans or
        emergencies. We do not sell or rent your personal data to third parties. Please refer
        to our Privacy Policy for details on how your data is collected, stored, and used.
      </p>

      <h2>5. QR Code Usage</h2>
      <p>
        Each TagQQ QR code is unique and linked only to your account. Any tampering,
        duplication, or unauthorized resale of QR codes is strictly prohibited. In case of
        misuse, TagQQ reserves the right to suspend or terminate your account.
      </p>

      <h2>6. Payments & Fees</h2>
      <p>
        TagQQ may offer free or paid plans for QR codes and services. All payments are
        processed via secure payment gateways. Fees, if applicable, are non-refundable unless
        otherwise stated.
      </p>

      <h2>7. Limitation of Liability</h2>
      <ul>
        <li>
          TagQQ is designed as an emergency assistance tool. We do not guarantee that every
          emergency situation will be resolved.
        </li>
        <li>
          The Company is not responsible for:
          <ul>
            <li>Delays or failures in SMS/WhatsApp/Email alerts</li>
            <li>Incorrect or outdated information entered by users</li>
            <li>
              Any misuse of information by third parties who scan the QR code
            </li>
          </ul>
        </li>
      </ul>

      <h2>8. Account Suspension & Termination</h2>
      <p>
        We reserve the right to suspend or terminate accounts in cases of misuse of services,
        providing false information, or breach of these Terms.
      </p>

      <h2>9. Intellectual Property</h2>
      <p>
        All rights to the TagQQ brand, logo, software, and QR system are owned by Xtown. Users
        may not copy, modify, or distribute our intellectual property without prior consent.
      </p>

      <h2>10. Governing Law</h2>
      <p>
        These Terms shall be governed by the laws of India. Any disputes shall be subject to
        the exclusive jurisdiction of Coimbatore courts.
      </p>

      <h2>11. Contact Us</h2>
      <p>
        For any queries, support, or complaints, please contact: <br />
        <strong>Xtown</strong> <br />
        RR Complex, Vivekanandha Nagar, Coimbatore, Tamil Nadu – 641005 <br />
        <a href="mailto:support@tagqq.com">support@tagqq.com</a>
      </p>
    </div>
  );
}

export default Terms;

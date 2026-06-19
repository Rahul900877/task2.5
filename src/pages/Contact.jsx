import { useState } from "react";
import Modal from "../components/Modal";

function Contact() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page">
      <h1>Contact Page</h1>

      <button onClick={() => setOpen(true)}>
        Open Contact Modal
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Contact Modal"
      >
        <p>Email: support@gmail.com</p>
        <p>Phone: +91 9876543210</p>
      </Modal>
    </div>
  );
}

export default Contact;
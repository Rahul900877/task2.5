import { useState } from "react";
import Modal from "../components/Modal";

function About() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page">
      <h1>About Page</h1>

      <button onClick={() => setOpen(true)}>
        Open About Modal
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="About Modal"
      >
        <p>
          This modal component is reused on the About page.
        </p>
      </Modal>
    </div>
  );
}

export default About;
import { useState } from "react";
import Modal from "../components/Modal";

function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page">
      <h1>Home Page</h1>

      <button onClick={() => setOpen(true)}>
        Open Home Modal
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        title="Home Modal"
      >
        <p>
          This modal component is reused on the Home page.
        </p>
      </Modal>
    </div>
  );
}

export default Home;
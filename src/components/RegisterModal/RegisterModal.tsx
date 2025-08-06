
import { Button, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { useState } from "react";

const RegisterModal = () => {

  const [openModal, setOpenModal] = useState(true);
  const [name, setName] = useState("");

  function onCloseModal() {
    setOpenModal(false);
    setName("");
  }

  return (
    <>
      <Button onClick={() => setOpenModal(true)}>Toggle modal</Button>
      <Modal show={openModal} size="md" onClose={onCloseModal} popup>
        <ModalHeader />
        <ModalBody>
          <div className="space-y-6">
            <h3 className="text-xl font-medium text-gray-900 dark:text-white">Register</h3>
            <div>
              <div className="mb-2 block">
                <Label htmlFor="email">Your Name</Label>
              </div>
              <TextInput
                id="name"
                placeholder="John Kamau"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>
            <div className="w-full">
              <Button>Submit</Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default RegisterModal;
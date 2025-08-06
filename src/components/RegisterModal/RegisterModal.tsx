
import { Button, Label, Modal, ModalBody, ModalHeader, TextInput } from "flowbite-react";
import { useEffect, useState, type FC } from "react";

type Props = {
  onChange: (name: string) => void
}
const RegisterModal: FC<Props> = ({onChange}) => {

  const [openModal, setOpenModal] = useState(true);
  const [name, setName] = useState("");

  function onCloseModal() {
    setOpenModal(false);
  };

  const onSubmit = () => {
    localStorage.setItem("username", name);
    setOpenModal(false);
    onChange(name)
  }

  return (
    <>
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
              <Button onClick={() => onSubmit()}>Submit</Button>
            </div>
          </div>
        </ModalBody>
      </Modal>
    </>
  );
};

export default RegisterModal;
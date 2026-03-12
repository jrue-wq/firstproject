import { useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X, Info, AlertTriangle, CheckCircle } from "lucide-react";

type ModalType = "info" | "warning" | "success";

interface ModalConfig {
  type: ModalType;
  title: string;
  description: string;
}

const modals: ModalConfig[] = [
  {
    type: "info",
    title: "Information",
    description: "This is an informational message with helpful details about the current action.",
  },
  {
    type: "warning",
    title: "Warning",
    description: "Please review this warning before proceeding. This action may have side effects.",
  },
  {
    type: "success",
    title: "Success",
    description: "Your action was completed successfully. Everything is working as expected.",
  },
];

const iconMap = {
  info: <Info className="w-6 h-6 text-blue-500" />,
  warning: <AlertTriangle className="w-6 h-6 text-yellow-500" />,
  success: <CheckCircle className="w-6 h-6 text-green-500" />,
};

const colorMap = {
  info: "bg-blue-50 border-blue-200",
  warning: "bg-yellow-50 border-yellow-200",
  success: "bg-green-50 border-green-200",
};

const buttonColorMap = {
  info: "bg-blue-600 hover:bg-blue-700",
  warning: "bg-yellow-500 hover:bg-yellow-600",
  success: "bg-green-600 hover:bg-green-700",
};

export default function App() {
  const [open, setOpen] = useState(false);
  const [activeModal, setActiveModal] = useState<ModalConfig>(modals[0]);

  const openModal = (modal: ModalConfig) => {
    setActiveModal(modal);
    setOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center gap-6 p-8">
      <h1 className="text-3xl font-bold text-gray-800">Modal Interface</h1>
      <p className="text-gray-500 text-sm">Click a button below to open a modal</p>

      <div className="flex flex-wrap gap-4 justify-center">
        {modals.map((modal) => (
          <button
            key={modal.type}
            onClick={() => openModal(modal)}
            className={`px-5 py-2.5 rounded-lg text-white font-medium transition-colors cursor-pointer ${buttonColorMap[modal.type]}`}
          >
            {modal.title}
          </button>
        ))}
      </div>

      <Dialog.Root open={open} onOpenChange={setOpen}>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 bg-black/50 backdrop-blur-sm animate-in fade-in-0" />
          <Dialog.Content
            className={`fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-md rounded-xl border p-6 shadow-xl bg-white animate-in fade-in-0 zoom-in-95 ${colorMap[activeModal.type]}`}
          >
            <div className="flex items-start gap-4">
              <div className="mt-0.5 shrink-0">{iconMap[activeModal.type]}</div>
              <div className="flex-1">
                <Dialog.Title className="text-lg font-semibold text-gray-900">
                  {activeModal.title}
                </Dialog.Title>
                <Dialog.Description className="mt-2 text-sm text-gray-600">
                  {activeModal.description}
                </Dialog.Description>
              </div>
              <Dialog.Close className="text-gray-400 hover:text-gray-600 transition-colors cursor-pointer">
                <X className="w-5 h-5" />
              </Dialog.Close>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <Dialog.Close className="px-4 py-2 text-sm rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer">
                Cancel
              </Dialog.Close>
              <button
                onClick={() => setOpen(false)}
                className={`px-4 py-2 text-sm rounded-lg text-white font-medium transition-colors cursor-pointer ${buttonColorMap[activeModal.type]}`}
              >
                Confirm
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}

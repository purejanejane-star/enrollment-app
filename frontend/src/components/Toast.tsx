import { CheckCircle, XCircle, Loader2, X } from "lucide-react";

import { ToastItem } from "../types/toast";

type Props = {
  toast: ToastItem;
  onClose: (id: number) => void;
};

export default function Toast({ toast, onClose }: Props) {
  const styles = {
    success: {
      bg: "bg-green-600",
      icon: <CheckCircle size={18} />,
    },

    error: {
      bg: "bg-red-600",
      icon: <XCircle size={18} />,
    },

    loading: {
      bg: "bg-blue-600",
      icon: <Loader2 size={18} className="animate-spin" />,
    },
  };

  return (
    <div
      className={`
          relative
          overflow-hidden
          min-w-[300px]
          rounded-xl
          shadow-xl
          text-white
          animate-toastIn
          group
          ${styles[toast.type].bg}
        `}
    >
      <div className="flex items-start gap-3 px-4 py-3">
        <div className="mt-0.5">{styles[toast.type].icon}</div>

        <div className="flex-1 text-sm">{toast.message}</div>

        <button
          onClick={() => onClose(toast.id)}
          className="
              opacity-70
              hover:opacity-100
              transition
            "
        >
          <X size={16} />
        </button>
      </div>

      <div
        className="toast-progress"
        style={{
          animationDuration: `${toast.duration || 3000}ms`,
        }}
      />
    </div>
  );
}

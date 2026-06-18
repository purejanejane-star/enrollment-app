import { useToastContext } from "../context/ToastProvider";

export default function useToast() {
  return useToastContext();
}

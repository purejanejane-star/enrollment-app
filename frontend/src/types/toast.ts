export type ToastType = "success" | "error" | "loading";

export interface ToastItem {
  id: number;
  message: string;
  type: ToastType;
  duration?: number;
}

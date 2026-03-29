import { toast } from "sonner";

export async function copyText(text: string, successMsg = "Copied") {
  try {
    await navigator.clipboard.writeText(text);
    toast.success(successMsg);
  } catch {
    toast.error("Could not copy to clipboard");
  }
}

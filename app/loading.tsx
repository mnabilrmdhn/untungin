// app/loading.tsx
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] w-full">
      <Loader2 className="w-12 h-12 animate-spin text-untungin-primary mb-4" />
      <h2 className="text-xl font-bold text-gray-800 mb-2">Untungin</h2>
      <p className="text-gray-500 font-medium animate-pulse">
        Menyiapkan dashboard Anda...
      </p>
    </div>
  );
}
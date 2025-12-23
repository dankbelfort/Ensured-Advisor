import { useEffect } from "react";
import { useLocation } from "wouter";
import { Loader2 } from "lucide-react";

export default function Processing() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    // Mock processing delay
    const timer = setTimeout(() => {
      setLocation("/report");
    }, 2500);

    return () => clearTimeout(timer);
  }, [setLocation]);

  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 text-center">
      <div className="relative">
        <div className="absolute inset-0 bg-[#4A9B9E]/20 rounded-full blur-xl animate-pulse"></div>
        <Loader2 className="w-12 h-12 text-[#1A3A52] animate-spin relative z-10" />
      </div>
      
      <h2 className="font-heading text-2xl font-semibold text-[#1A3A52] mt-8 mb-2">
        Analyzing your policy
      </h2>
      <p className="text-gray-500 max-w-md">
        Extracting coverage limits, waiting periods, and room rent clauses...
      </p>

      <div className="mt-12 w-full max-w-xs bg-gray-100 rounded-full h-1 overflow-hidden">
        <div className="h-full bg-[#4A9B9E] animate-[width_2s_ease-in-out_infinite]" style={{ width: '60%' }}></div>
      </div>
    </div>
  );
}

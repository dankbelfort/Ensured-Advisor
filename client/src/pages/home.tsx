import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Upload, FileText, CheckCircle, ArrowRight, ShieldCheck } from "lucide-react";
import { useDropzone } from "react-dropzone";
import generatedImage from '@assets/generated_images/minimal_abstract_geometric_background_with_deep_slate_blue_and_soft_teal_colors.png';

export default function Home() {
  const [, setLocation] = useLocation();
  const [isDragActive, setIsDragActive] = useState(false);

  const onDrop = () => {
    setLocation("/processing");
  };

  const { getRootProps, getInputProps } = useDropzone({ 
    onDrop,
    accept: {
      'application/pdf': ['.pdf'],
      'image/png': ['.png'],
      'image/jpeg': ['.jpg', '.jpeg']
    },
    multiple: false
  });

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans text-[#2B2B2B]">
      {/* Navbar */}
      <nav className="w-full py-6 px-6 md:px-12 flex justify-between items-center border-b border-gray-100">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-[#1A3A52]" />
          <span className="font-heading font-bold text-xl tracking-tight text-[#1A3A52]">Ensured</span>
        </div>
        <Button variant="ghost" onClick={() => setLocation("/report")} className="font-medium text-[#1A3A52]">
          View Sample Report
        </Button>
      </nav>

      <main className="flex-1 flex flex-col md:flex-row">
        {/* Left Content */}
        <div className="w-full md:w-1/2 flex flex-col justify-center px-6 md:px-12 lg:px-20 py-12">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-[#1A3A52] mb-6">
            We ensure<br />you’re insured.
          </h1>
          <p className="text-lg md:text-xl text-[#2B2B2B]/80 mb-10 max-w-lg leading-relaxed">
            Is your health insurance sufficient for today? Get an instant, unbiased check. No sales calls, just clarity.
          </p>
          
          <div 
            {...getRootProps()}
            className={`
              border-2 border-dashed rounded-lg p-10 text-center cursor-pointer transition-all duration-200
              ${isDragActive ? "border-[#4A9B9E] bg-[#4A9B9E]/5" : "border-gray-200 hover:border-[#1A3A52]/30 hover:bg-gray-50"}
            `}
          >
            <input {...getInputProps()} data-testid="input-policy-upload" />
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-[#1A3A52]/5 flex items-center justify-center">
                <Upload className="w-6 h-6 text-[#1A3A52]" />
              </div>
              <div>
                <p className="font-medium text-lg mb-1">Upload your policy</p>
                <p className="text-sm text-gray-500">PDF, JPG, or PNG. No forms to fill.</p>
              </div>
              <Button className="mt-2 bg-[#1A3A52] hover:bg-[#1A3A52]/90 text-white px-8">
                Select File
              </Button>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-6 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#4A9B9E]" />
              <span>Private & Secure</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#4A9B9E]" />
              <span>AI Analysis</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-[#4A9B9E]" />
              <span>Unbiased</span>
            </div>
          </div>
        </div>

        {/* Right Content - Visual */}
        <div className="hidden md:flex w-1/2 bg-[#F8FAFC] items-center justify-center relative overflow-hidden">
             <div 
                className="absolute inset-0 bg-cover bg-center opacity-90"
                style={{ backgroundImage: `url(${generatedImage})` }}
             />
             <div className="relative z-10 bg-white p-6 rounded-lg shadow-xl max-w-sm border border-gray-100 transform rotate-1 transition-transform hover:rotate-0 duration-500">
                <div className="flex items-center justify-between mb-4 border-b border-gray-100 pb-3">
                    <div className="font-heading font-semibold text-[#1A3A52]">Sufficiency Report</div>
                    <div className="text-xs font-mono text-gray-400">#8291</div>
                </div>
                <div className="space-y-3">
                    <div className="h-2 bg-gray-100 rounded w-3/4"></div>
                    <div className="h-2 bg-gray-100 rounded w-1/2"></div>
                    <div className="h-20 bg-[#1A3A52]/5 rounded border border-[#1A3A52]/10 p-3">
                        <div className="w-8 h-8 rounded-full bg-[#4A9B9E] mb-2 flex items-center justify-center">
                            <ShieldCheck className="w-4 h-4 text-white" />
                        </div>
                        <div className="h-2 bg-[#1A3A52]/20 rounded w-2/3"></div>
                    </div>
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex justify-between items-center">
                    <div className="text-xs text-gray-400 font-mono">Status</div>
                    <div className="text-xs font-bold text-[#3CBBA0]">SUFFICIENT</div>
                </div>
             </div>
        </div>
      </main>
    </div>
  );
}

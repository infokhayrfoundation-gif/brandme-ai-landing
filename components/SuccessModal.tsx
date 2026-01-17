
import React from 'react';
import { CheckCircle, Download, X, ExternalLink } from 'lucide-react';

interface SuccessModalProps {
  onClose: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-lg rounded-[48px] p-10 md:p-16 relative shadow-2xl border border-gray-100">
        <button 
          onClick={onClose}
          className="absolute top-8 right-8 p-2 text-gray-300 hover:text-gray-900 transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
        
        <div className="text-center">
          <div className="w-24 h-24 brand-gradient rounded-3xl flex items-center justify-center mx-auto mb-10 shadow-xl shadow-brand-mid/20">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
          <h2 className="text-4xl font-black mb-6 text-gray-900">You're In.</h2>
          <p className="text-gray-500 font-medium mb-12 leading-relaxed">
            Your payment was successful. The BrandMe AI Playbook is now yours. Start building your authority today.
          </p>
          
          <div className="space-y-4">
            <button className="w-full flex items-center justify-center gap-3 py-5 brand-gradient text-white font-black rounded-2xl hover:shadow-lg hover:shadow-brand-mid/30 transition-all">
              <Download className="w-6 h-6" />
              Download Playbook (PDF)
            </button>
            <button className="w-full flex items-center justify-center gap-3 py-5 bg-white text-gray-900 font-bold rounded-2xl border-2 border-gray-100 hover:bg-gray-50 transition-all">
              <ExternalLink className="w-5 h-5" />
              Access Notion Library
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

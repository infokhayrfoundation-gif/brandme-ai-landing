
import React, { useState } from 'react';

interface PaystackButtonWrapperProps {
  amount: number;
  email: string;
  planName: string;
  onSuccess: () => void;
  variant: 'primary' | 'secondary';
  label?: string;
  className?: string;
}

export const PaystackButtonWrapper: React.FC<PaystackButtonWrapperProps> = ({ 
  amount, 
  email, 
  planName, 
  onSuccess,
  variant,
  label = "Claim Access Now",
  className = ""
}) => {
  const [isLoading, setIsLoading] = useState(false);

  const handlePayment = () => {
    if (isLoading) return;
    
    if (!window.PaystackPop) {
      console.error("Paystack script not loaded. Please check your internet connection.");
      alert("Payment system is still loading. Please try again in a moment.");
      return;
    }

    setIsLoading(true);

    try {
      const handler = window.PaystackPop.setup({
        key: 'pk_test_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx', // Replace with actual public key
        email: email,
        amount: amount * 100, // Amount in kobo
        currency: 'NGN',
        metadata: {
          custom_fields: [
            {
              display_name: "Plan Name",
              variable_name: "plan_name",
              value: planName
            }
          ]
        },
        callback: (response: any) => {
          setIsLoading(false);
          onSuccess();
        },
        onClose: () => {
          setIsLoading(false);
        },
      });
      handler.openIframe();
    } catch (error) {
      console.error("Paystack error:", error);
      setIsLoading(false);
      alert("There was an error initializing the payment. Please try again.");
    }
  };

  const baseStyles = "w-full py-6 rounded-2xl font-black text-xl transition-all active:scale-95 text-center cursor-pointer shadow-xl disabled:opacity-70 disabled:cursor-not-allowed";
  const variants = {
    primary: "brand-gradient text-white hover:shadow-brand-mid/40 hover:-translate-y-1",
    secondary: "bg-gray-900 text-white hover:bg-black"
  };

  return (
    <button 
      onClick={handlePayment} 
      disabled={isLoading}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {isLoading ? "Preparing Checkout..." : label}
    </button>
  );
};

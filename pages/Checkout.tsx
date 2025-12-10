import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CheckoutStep } from '../types';
import { Check, Truck, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Checkout = () => {
  const { items, cartTotal, clearCart } = useCart();
  const [step, setStep] = useState<CheckoutStep>(CheckoutStep.DETAILS);
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    { id: CheckoutStep.DETAILS, label: 'Details', icon: ShoppingBag },
    { id: CheckoutStep.SHIPPING, label: 'Shipping', icon: Truck },
    { id: CheckoutStep.PAYMENT, label: 'Payment', icon: CreditCard },
  ];

  const handleNext = () => {
    setIsLoading(true);
    // Simulate API delay
    setTimeout(() => {
      setIsLoading(false);
      if (step === CheckoutStep.PAYMENT) {
        setStep(CheckoutStep.SUCCESS);
        clearCart();
      } else {
        setStep(step + 1);
      }
    }, 800);
  };

  if (items.length === 0 && step !== CheckoutStep.SUCCESS) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
        <h2 className="text-2xl font-serif italic">Your cart is empty</h2>
        <Link to="/catalog" className="bg-stone-900 text-white px-6 py-3 hover:bg-brand-600 transition-colors">
          Start Shopping
        </Link>
      </div>
    );
  }

  if (step === CheckoutStep.SUCCESS) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mb-6">
          <Check size={40} />
        </div>
        <h1 className="text-4xl font-serif italic text-stone-900 mb-4">Order Placed!</h1>
        <p className="text-stone-500 max-w-md mb-8">
          Thank you for your demo order. In a real application, you would receive a confirmation email shortly.
        </p>
        <Link to="/" className="bg-stone-900 text-white px-8 py-3 hover:bg-brand-600 transition-colors">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 min-h-screen py-12">
      <div className="container mx-auto px-4 md:px-8 max-w-5xl">
        {/* Progress Bar */}
        <div className="flex justify-center mb-12">
          <div className="flex items-center">
            {steps.map((s, idx) => (
              <React.Fragment key={s.id}>
                <div className={`flex flex-col items-center gap-2 ${step >= s.id ? 'text-stone-900' : 'text-stone-300'}`}>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                    step >= s.id ? 'border-stone-900 bg-stone-900 text-white' : 'border-stone-300'
                  }`}>
                    <s.icon size={18} />
                  </div>
                  <span className="text-xs font-medium uppercase tracking-wider">{s.label}</span>
                </div>
                {idx < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-4 ${step > s.id ? 'bg-stone-900' : 'bg-stone-300'}`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form Area */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-8 shadow-sm border border-stone-100 animate-slide-up">
              {step === CheckoutStep.DETAILS && (
                <div className="space-y-4">
                  <h2 className="text-xl font-serif italic mb-6">Contact Information</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input type="text" placeholder="First Name" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" defaultValue="John" />
                    <input type="text" placeholder="Last Name" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" defaultValue="Doe" />
                  </div>
                  <input type="email" placeholder="Email" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" defaultValue="demo@example.com" />
                  <input type="tel" placeholder="Phone" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" />
                </div>
              )}

              {step === CheckoutStep.SHIPPING && (
                <div className="space-y-4">
                  <h2 className="text-xl font-serif italic mb-6">Shipping Address</h2>
                  <input type="text" placeholder="Address" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" />
                  <div className="grid grid-cols-2 gap-4">
                     <input type="text" placeholder="City" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" />
                     <input type="text" placeholder="Postal Code" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" />
                  </div>
                  <div className="mt-6 border p-4 cursor-pointer border-brand-600 bg-brand-50 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      <div className="w-4 h-4 rounded-full border border-brand-600 bg-brand-600"></div>
                      <div>
                        <p className="font-medium text-stone-900">Standard Delivery</p>
                        <p className="text-sm text-stone-500">3-5 Business Days</p>
                      </div>
                    </div>
                    <span className="font-bold">Free</span>
                  </div>
                </div>
              )}

              {step === CheckoutStep.PAYMENT && (
                 <div className="space-y-4">
                  <h2 className="text-xl font-serif italic mb-6">Payment Method (Demo)</h2>
                  <div className="p-4 bg-stone-50 border border-stone-200 text-stone-500 text-sm mb-4">
                    This is a demo store. No real payment will be processed.
                  </div>
                  <input type="text" placeholder="Card Number" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" defaultValue="4242 4242 4242 4242" />
                  <div className="grid grid-cols-2 gap-4">
                     <input type="text" placeholder="MM/YY" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" defaultValue="12/25" />
                     <input type="text" placeholder="CVC" className="p-3 border border-stone-200 w-full focus:outline-none focus:border-stone-900" defaultValue="123" />
                  </div>
                 </div>
              )}

              <div className="mt-8 flex justify-between items-center">
                {step > CheckoutStep.DETAILS ? (
                    <button
                        onClick={() => setStep(step - 1)}
                        className="text-stone-500 hover:text-stone-900 font-medium"
                    >
                        Back
                    </button>
                ) : <div></div>}
                
                <button
                    onClick={handleNext}
                    disabled={isLoading}
                    className="bg-stone-900 text-white px-8 py-3 font-medium hover:bg-brand-600 transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                >
                    {isLoading ? 'Processing...' : step === CheckoutStep.PAYMENT ? 'Place Order' : 'Continue'}
                    {!isLoading && <ArrowRight size={16} />}
                </button>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 shadow-sm border border-stone-100 sticky top-24">
              <h3 className="font-serif italic text-lg mb-4">Order Summary</h3>
              <div className="space-y-4 max-h-64 overflow-auto mb-4 custom-scrollbar">
                {items.map((item) => (
                    <div key={item.id} className="flex gap-3 text-sm">
                        <div className="w-12 h-16 bg-stone-100 flex-shrink-0">
                            <img src={item.image} className="w-full h-full object-cover" alt="" />
                        </div>
                        <div className="flex-1">
                            <p className="font-medium text-stone-900">{item.name}</p>
                            <p className="text-stone-500">Qty: {item.quantity}</p>
                        </div>
                        <span className="text-stone-900">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                ))}
              </div>
              
              <div className="border-t border-stone-100 pt-4 space-y-2 text-sm">
                <div className="flex justify-between text-stone-500">
                    <span>Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-stone-500">
                    <span>Shipping</span>
                    <span>Free</span>
                </div>
                <div className="flex justify-between text-stone-900 font-bold text-lg pt-2">
                    <span>Total</span>
                    <span>${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

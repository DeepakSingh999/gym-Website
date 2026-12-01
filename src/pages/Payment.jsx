import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, CreditCard, Smartphone, CheckCircle, ArrowRight, Lock } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Payment = () => {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();
  const [planId, setPlanId] = useState('basic');

  useEffect(() => {
    if (!user) {
      navigate('/login');
    }
    // Try to get plan from localStorage that might have been saved in JoinPlan
    const savedPlan = localStorage.getItem('selectedPlan');
    if (savedPlan) {
      setPlanId(savedPlan);
    }
  }, [user, navigate]);

  const loadRazorpay = () => {
    return new Promise((resolve) => {
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  const handlePayment = async () => {
    setLoading(true);

    const res = await loadRazorpay();
    if (!res) {
      alert('Razorpay SDK failed to load. Are you online?');
      setLoading(false);
      return;
    }

    try {
      const token = localStorage.getItem('ironForgeToken');
      const checkoutType = localStorage.getItem('checkoutType');
      
      const createUrl = checkoutType === 'trainer' 
        ? '/api/trainer-bookings/create-order'
        : '/api/payment/create-order';
        
      const verifyUrl = checkoutType === 'trainer'
        ? '/api/trainer-bookings/verify'
        : '/api/payment/verify';
        
      const orderPayload = checkoutType === 'trainer' 
        ? {
            trainerId: localStorage.getItem('checkoutTrainerId'),
            date: localStorage.getItem('checkoutDate'),
            time: localStorage.getItem('checkoutTime'),
            duration: localStorage.getItem('checkoutDuration'),
            sessionType: localStorage.getItem('checkoutSessionType'),
            amount: localStorage.getItem('checkoutAmount')
          }
        : { planId, customAmount: localStorage.getItem('checkoutAmount') };

      // 1. Create order on backend
      const orderResponse = await fetch(createUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(orderPayload)
      });
      
      const orderData = await orderResponse.json();

      if (!orderResponse.ok) {
        alert(orderData.message || 'Error creating order');
        setLoading(false);
        return;
      }

      const verifyPayloadBase = checkoutType === 'trainer'
        ? {
            trainerId: localStorage.getItem('checkoutTrainerId'),
            date: localStorage.getItem('checkoutDate'),
            time: localStorage.getItem('checkoutTime'),
            duration: localStorage.getItem('checkoutDuration'),
            sessionType: localStorage.getItem('checkoutSessionType'),
            amount: orderData.amount / 100
          }
        : { planId: planId, amount: orderData.amount / 100 };

      // Check if it's a mock order
      if (orderData.keyId === 'mock') {
        alert('Real API keys not found. Processing a MOCK payment for testing.');
        const verifyResponse = await fetch(verifyUrl, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            ...verifyPayloadBase,
            razorpayOrderId: orderData.orderId,
            razorpayPaymentId: 'mock_payment_' + Date.now(),
            razorpaySignature: 'mock_signature'
          })
        });
        
        const verifyData = await verifyResponse.json();
        if (verifyResponse.ok) {
          alert(checkoutType === 'trainer' ? 'Trainer Booking Successful!' : 'Payment Successful & Membership Activated! (Mock)');
          
          if (checkoutType === 'trainer') {
            localStorage.removeItem('checkoutType');
            localStorage.removeItem('checkoutTrainerId');
            localStorage.removeItem('checkoutDate');
            localStorage.removeItem('checkoutTime');
            localStorage.removeItem('checkoutDuration');
            localStorage.removeItem('checkoutSessionType');
          }
          navigate('/profile');
        } else {
          alert(verifyData.message || 'Payment Verification Failed');
        }
        setLoading(false);
        return;
      }

      // 2. Initialize Razorpay Checkout
      const options = {
        key: orderData.keyId, // Fallback if env isn't available to client, but better to get from backend
        amount: orderData.amount,
        currency: orderData.currency,
        name: "Iron Forge Fitness",
        description: checkoutType === 'trainer' ? `Booking for Trainer Session` : `Subscription for ${planId.toUpperCase()} Plan`,
        image: "/favicon.svg",
        order_id: orderData.orderId,
        handler: async function (response) {
          // 3. Verify payment on backend
          const verifyResponse = await fetch(verifyUrl, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
              ...verifyPayloadBase,
              razorpayOrderId: response.razorpay_order_id,
              razorpayPaymentId: response.razorpay_payment_id,
              razorpaySignature: response.razorpay_signature
            })
          });
          
          const verifyData = await verifyResponse.json();
          if (verifyResponse.ok) {
            alert(checkoutType === 'trainer' ? 'Trainer Booking Successful!' : 'Payment Successful & Membership Activated!');
            
            if (checkoutType === 'trainer') {
              localStorage.removeItem('checkoutType');
              localStorage.removeItem('checkoutTrainerId');
              localStorage.removeItem('checkoutDate');
              localStorage.removeItem('checkoutTime');
              localStorage.removeItem('checkoutDuration');
              localStorage.removeItem('checkoutSessionType');
            }
            navigate('/profile');
          } else {
            alert(verifyData.message || 'Payment Verification Failed');
          }
        },
        prefill: {
          name: user?.name,
          email: user?.email,
          contact: user?.phone
        },
        theme: {
          color: "#ff3b3b"
        }
      };

      const paymentObject = new window.Razorpay(options);
      paymentObject.open();
    } catch (error) {
      console.error(error);
      alert('Something went wrong during checkout.');
    }
    setLoading(false);
  };

  return (
    <div className="bg-dark min-h-screen text-white pt-24 pb-20 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12">
          <ShieldCheck className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-3xl md:text-5xl font-black uppercase tracking-wider mb-2">Secure Checkout</h1>
          <p className="text-gray-400">Complete your payment to activate your {planId.toUpperCase()} membership.</p>
        </div>

        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6 md:p-8 mb-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
          
          <h2 className="text-xl font-bold uppercase mb-6 flex items-center gap-2">
            <Lock className="text-primary w-5 h-5" /> 
            Order Summary
          </h2>

          <div className="border-b border-gray-800 pb-6 mb-6">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-400 font-bold tracking-wider">Plan Name</span>
              <span className="font-black text-xl uppercase text-primary">{localStorage.getItem('checkoutTitle') || (planId + " MEMBERSHIP")}</span>
            </div>
          </div>
          
          <div className="mt-8">
            <button 
              onClick={handlePayment} 
              disabled={loading}
              className="w-full bg-primary hover:bg-primary-dark text-white font-black uppercase tracking-widest py-4 rounded-md transition duration-300 shadow-[0_0_20px_rgba(255,59,59,0.3)] flex justify-center items-center gap-2 disabled:opacity-50"
            >
              {loading ? 'PROCESSING...' : 'PAY NOW'} <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-xs text-gray-500 mt-4 flex justify-center items-center gap-1">
              <ShieldCheck size={12} /> Powered by Razorpay - 100% Secure Transaction
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Payment;

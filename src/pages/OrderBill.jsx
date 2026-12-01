import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, Printer, CheckCircle2 } from 'lucide-react';

const OrderBill = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!token) {
      navigate('/login');
      return;
    }
    const fetchOrder = async () => {
      try {
        const res = await fetch(`/api/orders/${id}`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        const data = await res.json();
        if (res.ok) {
          setOrder(data);
        } else {
          setError(data.message || 'Order not found');
        }
      } catch (err) {
        setError('Failed to fetch order details.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [id, token, navigate]);

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex justify-center items-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-[#e5a755]"></div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="min-h-screen bg-black flex flex-col justify-center items-center text-white">
        <p className="text-xl text-red-500 mb-4">{error || 'Order not found'}</p>
        <button onClick={() => navigate('/profile')} className="text-[#e5a755] underline">Back to Profile</button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-24 pb-12 px-4 print:pt-0 print:pb-0 print:bg-white print:text-black">
      
      {/* Action Bar (Hidden when printing) */}
      <div className="max-w-4xl mx-auto mb-6 flex justify-between items-center print:hidden">
        <button 
          onClick={() => navigate('/profile')} 
          className="flex items-center gap-2 text-gray-400 hover:text-white transition"
        >
          <ArrowLeft className="w-5 h-5" /> Back to Profile
        </button>
        <button 
          onClick={handlePrint}
          className="flex items-center gap-2 bg-[#e5a755] text-black font-bold px-6 py-2 rounded hover:bg-white transition uppercase text-sm"
        >
          <Printer className="w-5 h-5" /> Print / Save as PDF
        </button>
      </div>

      {/* Bill Container */}
      <div className="max-w-4xl mx-auto bg-dark-lighter border border-gray-800 p-8 md:p-12 rounded-xl print:bg-white print:border-none print:shadow-none print:p-0">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-800 pb-8 mb-8 print:border-gray-300">
          <div>
            <h1 className="text-3xl font-black text-[#e5a755] uppercase tracking-wider mb-1 print:text-black">IRON FORGE FITNESS</h1>
            <p className="text-gray-400 text-sm print:text-gray-600">Premium Supplements & Gear</p>
            <p className="text-gray-400 text-sm print:text-gray-600">www.ironforge.fitness | support@ironforge.fitness</p>
          </div>
          <div className="mt-6 md:mt-0 text-left md:text-right">
            <h2 className="text-2xl font-bold text-white uppercase print:text-gray-800">TAX INVOICE</h2>
            <p className="text-gray-400 text-sm print:text-gray-600">Order ID: <span className="text-white print:text-black">{order._id}</span></p>
            <p className="text-gray-400 text-sm print:text-gray-600">Date: <span className="text-white print:text-black">{new Date(order.createdAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span></p>
          </div>
        </div>

        {/* Customer Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          <div>
            <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2 print:text-gray-500">Billed To</h3>
            <p className="text-white font-bold text-lg print:text-black">{order.user.name}</p>
            <p className="text-gray-400 text-sm print:text-gray-700">{order.user.email}</p>
            {order.user.phone && <p className="text-gray-400 text-sm print:text-gray-700">Ph: {order.user.phone}</p>}
          </div>
          <div>
            <h3 className="text-gray-500 text-sm uppercase tracking-wider mb-2 print:text-gray-500">Shipping Address</h3>
            <p className="text-white print:text-black">{order.shippingAddress.address}</p>
            <p className="text-white print:text-black">{order.shippingAddress.city}, {order.shippingAddress.state}</p>
            <p className="text-white print:text-black">{order.shippingAddress.postalCode}, {order.shippingAddress.country}</p>
            {order.shippingAddress.phone && <p className="text-gray-400 text-sm mt-1 print:text-gray-700">Ph: {order.shippingAddress.phone}</p>}
          </div>
        </div>

        {/* Status */}
        <div className="flex items-center gap-2 mb-8 bg-[#111] p-4 rounded-lg border border-gray-800 print:bg-gray-100 print:border-gray-200">
          <CheckCircle2 className="w-6 h-6 text-green-500" />
          <span className="text-gray-300 print:text-gray-800">Payment Status: <strong className="text-white print:text-black">{order.isPaid ? 'PAID' : 'PENDING'}</strong> via {order.paymentMethod}</span>
        </div>

        {/* Items Table */}
        <div className="mb-8 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-gray-800 text-gray-400 uppercase text-xs tracking-wider print:border-gray-300 print:text-gray-500">
                <th className="pb-3 pl-2">Item</th>
                <th className="pb-3">Variant</th>
                <th className="pb-3 text-center">Qty</th>
                <th className="pb-3 text-right">Price</th>
                <th className="pb-3 text-right pr-2">Total</th>
              </tr>
            </thead>
            <tbody>
              {order.orderItems.map((item, index) => (
                <tr key={index} className="border-b border-gray-800/50 print:border-gray-200">
                  <td className="py-4 pl-2">
                    <p className="text-white font-medium print:text-black">{item.name}</p>
                  </td>
                  <td className="py-4">
                    <p className="text-gray-400 text-sm print:text-gray-600">
                      {item.flavour ? `Flavour: ${item.flavour}` : ''}
                      {item.flavour && item.size ? ' | ' : ''}
                      {item.size ? `Size: ${item.size}` : ''}
                      {!item.flavour && !item.size ? '-' : ''}
                    </p>
                  </td>
                  <td className="py-4 text-center text-gray-300 print:text-gray-700">{item.qty}</td>
                  <td className="py-4 text-right text-gray-300 print:text-gray-700">₹{item.price.toFixed(2)}</td>
                  <td className="py-4 text-right text-white font-medium pr-2 print:text-black">₹{(item.qty * item.price).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="flex justify-end">
          <div className="w-full md:w-1/2 lg:w-1/3 space-y-3">
            <div className="flex justify-between text-gray-400 print:text-gray-600">
              <span>Subtotal</span>
              <span>₹{(order.totalPrice - order.taxPrice - order.shippingPrice).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-400 print:text-gray-600">
              <span>Shipping</span>
              <span>{order.shippingPrice === 0 ? 'FREE' : `₹${order.shippingPrice.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between text-gray-400 print:text-gray-600 border-b border-gray-800 pb-3 print:border-gray-300">
              <span>Tax (GST)</span>
              <span>₹{order.taxPrice.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold text-white pt-2 print:text-black">
              <span>Grand Total</span>
              <span className="text-[#e5a755] print:text-black">₹{order.totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm print:border-gray-300 print:text-gray-500">
          <p>Thank you for shopping with Iron Forge Fitness!</p>
          <p>If you have any questions regarding this invoice, please contact support.</p>
        </div>

      </div>
    </div>
  );
};

export default OrderBill;

import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import { User, CreditCard, Clock, CheckCircle, Download, Eye, X, ShoppingCart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import VirtualIdCard from '../components/VirtualIdCard';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Profile = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [payments, setPayments] = useState([]);
  const [trainerBookings, setTrainerBookings] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showIdModal, setShowIdModal] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const cardRef = useRef(null);
  const downloadCardRef = useRef(null);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/login');
    }
    
    if (user) {
      const fetchPayments = async () => {
        const token = localStorage.getItem('ironForgeToken');
        try {
          const res = await fetch('/api/payment/history', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setPayments(data);
          }
        } catch (error) { console.error(error); }
      };

      const fetchTrainerBookings = async () => {
        const token = localStorage.getItem('ironForgeToken');
        try {
          const res = await fetch('/api/trainer-bookings/my-bookings', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setTrainerBookings(data);
          }
        } catch (error) { console.error(error); }
      };

      const fetchOrders = async () => {
        const token = localStorage.getItem('ironForgeToken');
        try {
          const res = await fetch('/api/orders/myorders', {
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            const data = await res.json();
            setOrders(data);
          }
        } catch (error) { console.error(error); }
      };

      fetchPayments();
      fetchTrainerBookings();
      fetchOrders();
    }
  }, [user, loading, navigate]);

  const downloadIdCard = async () => {
    // Determine which ref to use (modal or hidden download ref)
    const targetRef = showIdModal ? cardRef.current : downloadCardRef.current;
    if (!targetRef) return;
    
    setDownloading(true);
    try {
      const canvas = await html2canvas(targetRef, { backgroundColor: null, scale: 2 });
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width, canvas.height]
      });
      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width, canvas.height);
      pdf.save(`IronForge_IDCard_${user?.memberId || 'Card'}.pdf`);
      setTimeout(() => alert('ID Card downloaded successfully.'), 500);
    } catch (error) {
      console.error('Failed to download ID card', error);
      alert('Failed to generate PDF. Please try again.');
    } finally {
      setDownloading(false);
    }
  };

  if (loading || !user) return <div className="min-h-screen bg-dark flex items-center justify-center text-primary">LOADING...</div>;

  return (
    <div className="bg-dark min-h-screen text-white pt-24 pb-20 px-6">
      <div className="max-w-4xl mx-auto space-y-8">
        
        <h1 className="text-4xl font-black uppercase mb-8 border-l-4 border-primary pl-4">YOUR PROFILE</h1>
        
        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8 flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center text-4xl text-primary font-bold overflow-hidden">
            {user.photo ? (
              <img src={user.photo} alt="Profile" className="w-full h-full object-cover" />
            ) : (
              user.name.charAt(0)
            )}
          </div>
          <div className="flex-grow">
            <h2 className="text-2xl font-black uppercase">{user.name}</h2>
            <p className="text-gray-400">{user.email}</p>
            <p className="text-gray-400 mt-1">{user.phone}</p>
          </div>
        </div>

        {/* VIRTUAL ID CARD SECTION */}
        {user.activePlan && (
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-bold uppercase mb-2 flex items-center gap-2">
                <User className="text-[#e5a755]" /> VIRTUAL ID CARD
              </h3>
              <p className="text-gray-400 text-sm">Access your digital membership card.</p>
              <p className="text-white font-bold mt-2 text-lg">{user.memberId}</p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <button 
                onClick={() => setShowIdModal(true)}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#111] border border-[#e5a755] text-[#e5a755] hover:bg-[#e5a755] hover:text-black font-bold uppercase text-xs tracking-widest py-3 px-6 rounded transition"
              >
                <Eye size={16} /> VIEW ID CARD
              </button>
              <button 
                onClick={downloadIdCard}
                disabled={downloading}
                className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-[#e5a755] hover:bg-[#d4af37] text-black font-bold uppercase text-xs tracking-widest py-3 px-6 rounded transition disabled:opacity-50"
              >
                <Download size={16} /> {downloading ? 'GENERATING...' : 'DOWNLOAD'}
              </button>
            </div>
          </div>
        )}

        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8">
          <h3 className="text-xl font-bold uppercase mb-4 flex items-center gap-2 border-b border-gray-800 pb-4">
            <CheckCircle className="text-primary" /> Active Membership
          </h3>
          {user.activePlan ? (
            <div>
              <p className="text-2xl font-black text-primary uppercase">{user.activePlan} PLAN</p>
              <p className="text-gray-400 mt-2">Expires on: {new Date(user.planExpiry).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</p>
            </div>
          ) : (
            <p className="text-gray-400">You do not have an active membership. <span onClick={() => navigate('/memberships')} className="text-primary cursor-pointer font-bold hover:underline">Get one now.</span></p>
          )}
        </div>

        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8">
          <h3 className="text-xl font-bold uppercase mb-4 flex items-center gap-2 border-b border-gray-800 pb-4">
            <CreditCard className="text-primary" /> Payment History
          </h3>
          {payments.length === 0 ? (
            <p className="text-gray-400">No payment history found.</p>
          ) : (
            <div className="space-y-4">
              {payments.map(payment => (
                <div key={payment._id} className="flex justify-between items-center bg-[#111] p-4 rounded-lg border border-gray-800">
                  <div>
                    <p className="font-bold uppercase">{payment.plan} PLAN</p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(payment.createdAt).toLocaleString()}</p>
                    <p className="text-xs text-gray-500">Order ID: {payment.razorpayOrderId}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-primary">₹{payment.amount}</p>
                    <span className="text-[10px] bg-green-500/20 text-green-500 px-2 py-1 rounded-full uppercase font-bold tracking-wider">
                      {payment.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8">
          <h3 className="text-xl font-bold uppercase mb-4 flex items-center gap-2 border-b border-gray-800 pb-4">
            <User className="text-primary" /> My Trainer Sessions
          </h3>
          {trainerBookings.length === 0 ? (
            <p className="text-gray-400">No trainer sessions booked yet. <span onClick={() => navigate('/trainers')} className="text-primary cursor-pointer font-bold hover:underline">Find a trainer.</span></p>
          ) : (
            <div className="space-y-4">
              {trainerBookings.map(booking => (
                <div key={booking._id} className="flex flex-col md:flex-row md:justify-between md:items-center bg-[#111] p-4 rounded-lg border border-gray-800 gap-4">
                  <div>
                    <p className="font-bold uppercase text-lg text-primary">{booking.trainer?.name || 'Trainer'}</p>
                    <p className="text-sm text-gray-300 font-bold mt-1">{booking.sessionType}</p>
                    <p className="text-xs text-gray-400 mt-1 flex items-center gap-2">
                      <Clock size={14} className="text-[#e5a755]" /> {booking.date} at {booking.time} ({booking.duration})
                    </p>
                    <p className="text-xs text-gray-500 mt-2">Booking ID: {booking._id}</p>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="font-black text-white text-lg">₹{booking.amount}</p>
                    <div className="flex items-center gap-2 mt-2 md:justify-end">
                      <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wider ${booking.paymentStatus === 'Completed' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                        {booking.paymentStatus}
                      </span>
                      <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wider ${booking.status === 'Completed' ? 'bg-blue-500/20 text-blue-500' : booking.status === 'Cancelled' ? 'bg-red-500/20 text-red-500' : 'bg-[#e5a755]/20 text-[#e5a755]'}`}>
                        {booking.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* E-commerce Orders */}
        <div className="bg-dark-lighter border border-gray-800 rounded-xl p-8">
          <h3 className="text-xl font-bold uppercase mb-4 flex items-center gap-2 border-b border-gray-800 pb-4">
            <ShoppingCart className="text-primary" /> Shopping Orders
          </h3>
          {orders.length === 0 ? (
            <p className="text-gray-400">No shopping orders found. <span onClick={() => navigate('/shop')} className="text-primary cursor-pointer font-bold hover:underline">Shop now.</span></p>
          ) : (
            <div className="space-y-4">
              {orders.map(order => (
                <div key={order._id} className="flex flex-col md:flex-row md:justify-between md:items-center bg-[#111] p-4 rounded-lg border border-gray-800 gap-4">
                  <div>
                    <p className="font-bold uppercase text-lg text-white">Order <span className="text-primary text-sm">#{order._id.substring(order._id.length - 6)}</span></p>
                    <p className="text-xs text-gray-500 mt-1">{new Date(order.createdAt).toLocaleString()}</p>
                    <p className="text-sm text-gray-300 mt-2">{order.orderItems.length} Items • ₹{order.totalPrice.toFixed(2)}</p>
                  </div>
                  <div className="flex flex-col items-end gap-2 text-right">
                    <span className="text-[10px] bg-green-500/20 text-green-500 px-2 py-1 rounded-full uppercase font-bold tracking-wider">
                      {order.isPaid ? 'PAID' : 'PENDING'}
                    </span>
                    <button 
                      onClick={() => navigate(`/order/${order._id}/bill`)}
                      className="text-xs bg-gray-800 hover:bg-gray-700 text-white px-3 py-1.5 rounded transition font-bold"
                    >
                      VIEW BILL
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>

      {/* HIDDEN ID CARD FOR PDF GENERATION */}
      <div className="absolute -left-[9999px] top-0 opacity-0 pointer-events-none">
        <div ref={downloadCardRef}>
          <VirtualIdCard user={user} />
        </div>
      </div>

      {/* ID CARD MODAL */}
      {showIdModal && (
        <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
          <div className="relative">
            <button 
              onClick={() => setShowIdModal(false)}
              className="absolute -top-12 right-0 text-white hover:text-primary transition"
            >
              <X size={32} />
            </button>
            <div className="overflow-auto max-w-full max-h-[80vh] flex justify-center custom-scrollbar">
              <div ref={cardRef}>
                <VirtualIdCard user={user} />
              </div>
            </div>
            <div className="text-center mt-6">
              <button 
                onClick={downloadIdCard}
                disabled={downloading}
                className="bg-[#e5a755] hover:bg-[#d4af37] text-black font-bold uppercase tracking-widest py-3 px-8 rounded transition inline-flex items-center gap-2 disabled:opacity-50"
              >
                <Download size={18} /> {downloading ? 'GENERATING PDF...' : 'DOWNLOAD AS PDF'}
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Profile;

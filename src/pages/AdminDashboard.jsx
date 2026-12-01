import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Users, CreditCard, Activity } from 'lucide-react';

const AdminDashboard = () => {
  const { user, loading } = useAuth();
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [payments, setPayments] = useState([]);
  const [trainerBookings, setTrainerBookings] = useState([]);
  const [trainers, setTrainers] = useState([]);
  const [adminLoading, setAdminLoading] = useState(true);

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        navigate('/');
      } else {
        fetchAdminData();
      }
    }
  }, [user, loading, navigate]);

  const fetchAdminData = async () => {
    try {
      const token = localStorage.getItem('ironForgeToken');
      const [usersRes, paymentsRes, bookingsRes, trainersRes] = await Promise.all([
        fetch('/api/admin/users', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/admin/payments', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/trainer-bookings/all-bookings', { headers: { Authorization: `Bearer ${token}` } }),
        fetch('/api/trainers')
      ]);
      
      if (usersRes.ok && paymentsRes.ok) {
        setUsers(await usersRes.json());
        setPayments(await paymentsRes.json());
      }
      if (bookingsRes.ok) setTrainerBookings(await bookingsRes.json());
      if (trainersRes.ok) setTrainers(await trainersRes.json());
      
    } catch (error) {
      console.error(error);
    } finally {
      setAdminLoading(false);
    }
  };

  if (loading || adminLoading) return <div className="min-h-screen bg-dark flex items-center justify-center text-primary font-bold">LOADING ADMIN...</div>;

  return (
    <div className="bg-dark min-h-screen text-white pt-24 pb-20 px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        
        <h1 className="text-4xl font-black uppercase mb-8 border-l-4 border-primary pl-4">ADMIN DASHBOARD</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6 flex items-center gap-4">
            <div className="p-4 bg-primary/10 rounded-full text-primary"><Users size={32} /></div>
            <div>
              <p className="text-gray-400 font-bold text-sm uppercase">Total Users</p>
              <p className="text-3xl font-black">{users.length}</p>
            </div>
          </div>
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6 flex items-center gap-4">
            <div className="p-4 bg-primary/10 rounded-full text-primary"><Activity size={32} /></div>
            <div>
              <p className="text-gray-400 font-bold text-sm uppercase">Active Members</p>
              <p className="text-3xl font-black">{users.filter(u => u.activePlan).length}</p>
            </div>
          </div>
          <div className="bg-dark-lighter border border-gray-800 rounded-xl p-6 flex items-center gap-4">
            <div className="p-4 bg-primary/10 rounded-full text-primary"><CreditCard size={32} /></div>
            <div>
              <p className="text-gray-400 font-bold text-sm uppercase">Total Revenue</p>
              <p className="text-3xl font-black text-primary">₹{payments.reduce((acc, p) => acc + p.amount, 0)}</p>
            </div>
          </div>
        </div>

        <div className="space-y-12">
          <div>
            <h2 className="text-2xl font-bold uppercase mb-4">Recent Payments</h2>
            <div className="overflow-x-auto bg-dark-lighter border border-gray-800 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111] text-gray-400 uppercase font-bold text-xs">
                  <tr>
                    <th className="p-4">Date</th>
                    <th className="p-4">User</th>
                    <th className="p-4">Plan</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {payments.slice(0, 10).map(payment => (
                    <tr key={payment._id} className="hover:bg-[#111] transition">
                      <td className="p-4">{new Date(payment.createdAt).toLocaleDateString()}</td>
                      <td className="p-4 font-bold">{payment.user?.name || 'Unknown'}</td>
                      <td className="p-4 uppercase">{payment.plan}</td>
                      <td className="p-4 font-black text-primary">₹{payment.amount}</td>
                      <td className="p-4">
                        <span className="text-[10px] bg-green-500/20 text-green-500 px-2 py-1 rounded-full uppercase font-bold tracking-wider">
                          {payment.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold uppercase mb-4">Registered Users</h2>
            <div className="overflow-x-auto bg-dark-lighter border border-gray-800 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111] text-gray-400 uppercase font-bold text-xs">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Email</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Role</th>
                    <th className="p-4">Active Plan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {users.map(u => (
                    <tr key={u._id} className="hover:bg-[#111] transition">
                      <td className="p-4 font-bold">{u.name}</td>
                      <td className="p-4">{u.email}</td>
                      <td className="p-4">{u.phone}</td>
                      <td className="p-4 uppercase text-xs">{u.role}</td>
                      <td className="p-4 uppercase font-bold text-primary">{u.activePlan || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-bold uppercase mb-4">Trainer Bookings</h2>
            <div className="overflow-x-auto bg-dark-lighter border border-gray-800 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111] text-gray-400 uppercase font-bold text-xs">
                  <tr>
                    <th className="p-4">Date/Time</th>
                    <th className="p-4">User</th>
                    <th className="p-4">Trainer</th>
                    <th className="p-4">Amount</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {trainerBookings.map(booking => (
                    <tr key={booking._id} className="hover:bg-[#111] transition">
                      <td className="p-4">{booking.date} at {booking.time}</td>
                      <td className="p-4 font-bold">{booking.user?.name || 'Unknown'}</td>
                      <td className="p-4 uppercase text-[#e5a755]">{booking.trainer?.name || 'Unknown'}</td>
                      <td className="p-4 font-black">₹{booking.amount}</td>
                      <td className="p-4">
                        <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wider ${booking.paymentStatus === 'Completed' ? 'bg-green-500/20 text-green-500' : 'bg-yellow-500/20 text-yellow-500'}`}>
                          {booking.paymentStatus}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold uppercase mb-4">Manage Trainers</h2>
            <div className="overflow-x-auto bg-dark-lighter border border-gray-800 rounded-xl">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#111] text-gray-400 uppercase font-bold text-xs">
                  <tr>
                    <th className="p-4">Name</th>
                    <th className="p-4">Title</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Clients</th>
                    <th className="p-4">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800">
                  {trainers.map(t => (
                    <tr key={t._id} className="hover:bg-[#111] transition">
                      <td className="p-4 font-bold">{t.name}</td>
                      <td className="p-4 text-gray-400">{t.title}</td>
                      <td className="p-4 text-[#e5a755] font-black">₹{t.pricePerSession}</td>
                      <td className="p-4">{t.clientCount}</td>
                      <td className="p-4">
                        <span className={`text-[10px] px-2 py-1 rounded-full uppercase font-bold tracking-wider ${t.status === 'Active' ? 'bg-green-500/20 text-green-500' : 'bg-red-500/20 text-red-500'}`}>
                          {t.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

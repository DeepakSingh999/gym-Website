import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Classes from './pages/Classes';
import Memberships from './pages/Memberships';
import Shop from './pages/Shop';
import Supplements from './pages/Supplements';
import ProductDetails from './pages/ProductDetails';
import Checkout from './pages/Checkout';
import OrderBill from './pages/OrderBill';
import ProMembership from './pages/ProMembership';
import BasicMembership from './pages/BasicMembership';
import EliteMembership from './pages/EliteMembership';
import BookSpot from './pages/BookSpot';
import JoinPlan from './pages/JoinPlan';
import CreateAccount from './pages/CreateAccount';
import Login from './pages/Login';
import Profile from './pages/Profile';
import AdminDashboard from './pages/AdminDashboard';
import Payment from './pages/Payment';
import Trainers from './pages/Trainers';
import TrainerProfile from './pages/TrainerProfile';
import { CartProvider } from './context/CartContext';
import { AuthProvider } from './context/AuthContext';
import CartSidebar from './components/CartSidebar';

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <CartSidebar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/classes" element={<Classes />} />
                <Route path="/memberships" element={<Memberships />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/supplements" element={<Supplements />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/order/:id/bill" element={<OrderBill />} />
                <Route path="/basic" element={<BasicMembership />} />
                <Route path="/pro" element={<ProMembership />} />
                <Route path="/elite" element={<EliteMembership />} />
                <Route path="/book-spot/:id" element={<BookSpot />} />
                <Route path="/join/:planId" element={<JoinPlan />} />
                <Route path="/create-account" element={<CreateAccount />} />
                <Route path="/login" element={<Login />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/payment" element={<Payment />} />
                <Route path="/trainers" element={<Trainers />} />
                <Route path="/trainers/:id" element={<TrainerProfile />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;

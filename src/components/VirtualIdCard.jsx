import React from 'react';
import Barcode from 'react-barcode';
import QRCode from 'react-qr-code';
import { Dumbbell } from 'lucide-react';

const VirtualIdCard = ({ user }) => {
  const memberId = user?.memberId || 'IFB-TBD';
  const name = user?.name || 'IRON FORGE MEMBER';
  const plan = user?.activePlan ? user.activePlan.toUpperCase() + ' MEMBER' : 'NO ACTIVE PLAN';
  const joiningDate = user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A';
  const validTill = user?.planExpiry ? new Date(user.planExpiry).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) : 'N/A';
  const phone = user?.phone || 'N/A';
  const isExpired = user?.planExpiry && new Date(user.planExpiry) < new Date();
  
  return (
    <div className="w-full flex justify-center overflow-hidden py-4">
      <div 
        className="transform origin-top scale-[0.4] sm:scale-[0.6] md:scale-[0.8] lg:scale-100 transition-transform duration-300"
        style={{ width: '800px', height: '600px' }}
      >
        <div id="virtual-id-card" className="w-[800px] h-[600px] flex gap-8 p-4 bg-transparent font-sans">
          {/* FRONT SIDE */}
          <div className="w-[380px] h-[550px] bg-[#111] rounded-2xl overflow-hidden relative border border-gray-800 shadow-2xl flex flex-col">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[#e5a755]/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#e5a755]/5 rounded-full blur-3xl -ml-20 -mb-20"></div>
        <div className="absolute top-[160px] -left-10 w-[500px] h-12 bg-[#e5a755] transform -rotate-[15deg]"></div>
        
        <div className="pt-8 pb-4 text-center z-10">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Dumbbell className="text-[#e5a755] w-6 h-6 transform -rotate-45" />
            <h1 className="text-white text-xl font-black uppercase tracking-widest">IRON FORGE <span className="font-light text-xs block tracking-widest">FITNESS</span></h1>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="h-px bg-[#e5a755] w-8"></div>
            <span className="text-[#e5a755] text-xs font-bold tracking-widest">MEMBER ID CARD</span>
            <div className="h-px bg-[#e5a755] w-8"></div>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-2 mb-4">
          <div className="w-32 h-32 rounded-full border-4 border-[#111] ring-4 ring-[#e5a755] overflow-hidden bg-gray-800">
            {user?.photo ? (
              <img src={user.photo} alt={name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-500"><Dumbbell size={32} /></div>
            )}
          </div>
        </div>

        <div className="text-center z-10 px-6">
          <h2 className="text-white text-2xl font-black uppercase tracking-wider mb-1">{name}</h2>
          <p className="text-[#e5a755] text-sm font-bold tracking-widest mb-6">{plan}</p>
          <div className="space-y-2 text-left mb-6">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center gap-2">MEMBER ID</span>
              <span className="text-white font-bold">{memberId}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center gap-2">JOINING DATE</span>
              <span className="text-white font-bold">{joiningDate}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center gap-2">VALID TILL</span>
              <span className="text-white font-bold">{validTill}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-400 flex items-center gap-2">PHONE</span>
              <span className="text-white font-bold">{phone}</span>
            </div>
          </div>
        </div>
        
        <div className="mt-auto bg-white py-2 flex justify-center w-[90%] mx-auto rounded-t-lg">
          <Barcode value={memberId} width={1.8} height={40} fontSize={12} displayValue={false} background="#ffffff" />
        </div>
        <div className="bg-[#e5a755] text-black text-[10px] font-bold text-center py-2 uppercase tracking-widest">
          www.ironforgefitness.com
        </div>
        {isExpired && (
          <div className="absolute inset-0 bg-black/70 z-20 flex items-center justify-center">
            <div className="bg-red-600 text-white font-black text-2xl px-6 py-2 transform -rotate-12 uppercase tracking-widest border-4 border-red-800">
              MEMBERSHIP EXPIRED
            </div>
          </div>
        )}
      </div>

      {/* BACK SIDE */}
      <div className="w-[380px] h-[550px] bg-[#111] rounded-2xl overflow-hidden relative border border-gray-800 shadow-2xl flex flex-col">
        <div className="bg-black py-8 text-center border-b border-gray-800">
          <div className="flex items-center justify-center gap-2">
            <Dumbbell className="text-[#e5a755] w-6 h-6 transform -rotate-45" />
            <h1 className="text-white text-xl font-black uppercase tracking-widest">IRON FORGE <span className="font-light text-xs block tracking-widest">FITNESS</span></h1>
          </div>
        </div>
        <div className="p-8 flex-grow">
          <h3 className="text-[#e5a755] text-sm font-bold uppercase tracking-widest mb-4">Terms & Conditions</h3>
          <ul className="text-gray-300 text-xs space-y-3 list-disc pl-4 pr-2">
            <li>This card is non-transferable.</li>
            <li>This card is valid only for the person mentioned on the front.</li>
            <li>Member must carry this card while visiting the gym.</li>
            <li>Iron Forge Fitness reserves the right to cancel membership without prior notice if terms are violated.</li>
          </ul>
          <div className="mt-12 border-b border-gray-600 w-32 pb-1 text-center text-white/50 text-[10px] italic">
            Digitally Generated
          </div>
          <p className="text-[#e5a755] text-[10px] font-bold mt-1 tracking-widest">AUTHORISED SIGNATURE</p>
        </div>
        <div className="w-[500px] h-20 bg-[#e5a755] transform -rotate-[5deg] origin-left -mb-10 scale-110"></div>
        <div className="bg-[#e5a755] px-6 py-4 z-10 flex flex-col gap-4">
          <div className="flex items-center gap-4 bg-[#111] p-3 rounded-lg border border-gray-800">
            <div className="bg-white p-1 rounded-md shrink-0">
              <QRCode value={`https://ironforgefitness.com/verify/${memberId}`} size={60} />
            </div>
            <div>
              <p className="text-gray-300 text-xs tracking-widest mb-1">SCAN TO VISIT</p>
              <p className="text-[#e5a755] text-sm font-bold tracking-widest">OUR WEBSITE</p>
            </div>
          </div>
          <div className="text-black text-[10px] flex gap-2 pt-2 border-t border-black/20">
            <span className="font-black text-sm">📍</span>
            <p>
              <strong className="block text-xs uppercase tracking-wider mb-0.5">Iron Forge Fitness</strong>
              hardaspur luckey pg near auto stand
            </p>
          </div>
        </div>
      </div>
    </div>
    </div>
    </div>
  );
};

export default VirtualIdCard;

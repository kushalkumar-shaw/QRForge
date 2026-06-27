import { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { qrService } from '../services/qr';
import { toast } from 'react-hot-toast';
import { motion, AnimatePresence } from 'framer-motion';
import { Link2, Type, Wifi, UserSquare, Download, Trash2, Settings2, Loader2, QrCode } from 'lucide-react';

const TABS = [
  { id: 'url', label: 'URL', icon: Link2 },
  { id: 'text', label: 'Text', icon: Type },
  { id: 'wifi', label: 'WiFi', icon: Wifi },
  { id: 'contact', label: 'Contact', icon: UserSquare },
];

export default function Dashboard() {
  const { user } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('url');
  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  // Form State
  const [qrData, setQrData] = useState('');
  const [wifiData, setWifiData] = useState({ ssid: '', password: '', encryption: 'WPA' });
  const [contactData, setContactData] = useState({ name: '', phone: '', email: '' });
  
  // Customization State
  const [showCustomization, setShowCustomization] = useState(false);
  const [customization, setCustomization] = useState({
    size: 500,
    color: '#000000',
    background: '#ffffff'
  });

  const [generatedQr, setGeneratedQr] = useState(null);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      const res = await qrService.getHistory();
      if (res.success) {
        setHistory(res.data);
      }
    } catch (err) {
      toast.error('Failed to load history');
    } finally {
      setLoadingHistory(false);
    }
  };

  const buildTextData = () => {
    switch (activeTab) {
      case 'url':
      case 'text':
        return qrData;
      case 'wifi':
        return `WIFI:T:${wifiData.encryption};S:${wifiData.ssid};P:${wifiData.password};;`;
      case 'contact':
        return `BEGIN:VCARD\nVERSION:3.0\nN:${contactData.name}\nTEL:${contactData.phone}\nEMAIL:${contactData.email}\nEND:VCARD`;
      default:
        return qrData;
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    const textToEncode = buildTextData();
    if (!textToEncode) {
      return toast.error('Please enter data to encode');
    }

    setGenerating(true);
    try {
      const payload = {
        text: textToEncode,
        type: activeTab,
        ...customization
      };
      const res = await qrService.generateQR(payload);
      if (res.success) {
        setGeneratedQr(res.data.qrImage);
        toast.success('QR Code generated!');
        fetchHistory(); // Refresh history
      }
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to generate QR Code');
    } finally {
      setGenerating(false);
    }
  };

  const handleDelete = async (id) => {
    setDeletingId(id);
    try {
      const res = await qrService.deleteQR(id);
      if (res.success) {
        toast.success('QR Code deleted');
        setHistory(history.filter(item => item._id !== id));
      }
    } catch (err) {
      toast.error('Failed to delete QR Code');
    } finally {
      setDeletingId(null);
    }
  };

  const handleDownload = async (imageUrl, name) => {
    try {
      const response = await fetch(imageUrl);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `qrforge-${name || 'code'}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch (err) {
      // Fallback for simple download
      window.open(imageUrl, '_blank');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Left Column - Form */}
        <div className="w-full md:w-1/2 lg:w-7/12 space-y-6">
          <div className="mb-8">
            <h1 className="text-3xl font-heading font-bold text-white mb-2">Create New QR Code</h1>
            <p className="text-slate-400">Select a type and enter your details to generate.</p>
          </div>

          <div className="glass-card rounded-2xl p-1">
            <div className="flex gap-1 p-1 bg-black/20 rounded-xl overflow-x-auto no-scrollbar">
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-lg font-medium transition-all duration-300 min-w-[100px] ${
                      isActive ? 'bg-primary/20 text-primary shadow-sm' : 'text-slate-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                )
              })}
            </div>

            <form onSubmit={handleGenerate} className="p-5 sm:p-6 space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {(activeTab === 'url' || activeTab === 'text') && (
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-2">
                        {activeTab === 'url' ? 'Website URL' : 'Text Content'}
                      </label>
                      <input
                        type={activeTab === 'url' ? 'url' : 'text'}
                        value={qrData}
                        onChange={(e) => setQrData(e.target.value)}
                        placeholder={activeTab === 'url' ? 'https://example.com' : 'Enter text here...'}
                        className="glass-input w-full"
                        required
                      />
                    </div>
                  )}

                  {activeTab === 'wifi' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Network Name (SSID)</label>
                        <input type="text" value={wifiData.ssid} onChange={(e) => setWifiData({...wifiData, ssid: e.target.value})} className="glass-input w-full" required />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Password</label>
                        <input type="text" value={wifiData.password} onChange={(e) => setWifiData({...wifiData, password: e.target.value})} className="glass-input w-full" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Encryption</label>
                        <select value={wifiData.encryption} onChange={(e) => setWifiData({...wifiData, encryption: e.target.value})} className="glass-input w-full">
                          <option value="WPA">WPA/WPA2</option>
                          <option value="WEP">WEP</option>
                          <option value="nopass">None</option>
                        </select>
                      </div>
                    </div>
                  )}

                  {activeTab === 'contact' && (
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                        <input type="text" value={contactData.name} onChange={(e) => setContactData({...contactData, name: e.target.value})} className="glass-input w-full" required />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                          <input type="tel" value={contactData.phone} onChange={(e) => setContactData({...contactData, phone: e.target.value})} className="glass-input w-full" />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-slate-300 mb-2">Email</label>
                          <input type="email" value={contactData.email} onChange={(e) => setContactData({...contactData, email: e.target.value})} className="glass-input w-full" />
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Customization Toggle */}
              <div className="border-t border-white/10 pt-6">
                <button 
                  type="button" 
                  onClick={() => setShowCustomization(!showCustomization)}
                  className="flex items-center gap-2 text-sm text-primary hover:text-primary-hover transition-colors"
                >
                  <Settings2 className="w-4 h-4" />
                  {showCustomization ? 'Hide Customization' : 'Customize Colors & Size'}
                </button>
                
                <AnimatePresence>
                  {showCustomization && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden mt-4 space-y-4 bg-black/20 p-4 rounded-xl border border-white/5"
                    >
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-2">Size (px)</label>
                        <input 
                          type="range" min="200" max="1000" step="50"
                          value={customization.size} 
                          onChange={(e) => setCustomization({...customization, size: parseInt(e.target.value)})} 
                          className="w-full accent-primary" 
                        />
                        <div className="text-right text-xs text-slate-500 mt-1">{customization.size}px</div>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <label className="block text-xs font-medium text-slate-400 mb-2">Foreground Color</label>
                          <div className="flex gap-2 items-center">
                            <input type="color" value={customization.color} onChange={(e) => setCustomization({...customization, color: e.target.value})} className="h-8 w-8 rounded cursor-pointer bg-transparent border-0 p-0" />
                            <span className="text-xs text-slate-300">{customization.color}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <label className="block text-xs font-medium text-slate-400 mb-2">Background Color</label>
                          <div className="flex gap-2 items-center">
                            <input type="color" value={customization.background} onChange={(e) => setCustomization({...customization, background: e.target.value})} className="h-8 w-8 rounded cursor-pointer bg-transparent border-0 p-0" />
                            <span className="text-xs text-slate-300">{customization.background}</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button type="submit" disabled={generating} className="btn-primary w-full py-3 text-lg font-bold mt-4">
                {generating ? <Loader2 className="w-5 h-5 animate-spin mx-auto" /> : 'Generate QR Code'}
              </button>
            </form>
          </div>
        </div>

        {/* Right Column - Results & History */}
        <div className="w-full md:w-1/2 lg:w-5/12 space-y-8">
          
          {/* Latest Generated QR */}
          <div className="glass-card rounded-2xl p-6 min-h-[300px] flex flex-col items-center justify-center relative overflow-hidden group">
            {/* Ambient glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-primary/20 blur-[100px] rounded-full pointer-events-none"></div>
            
            {generatedQr ? (
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="relative z-10 text-center"
              >
                <div className="bg-white p-4 rounded-xl shadow-2xl mb-6">
                  <img src={generatedQr} alt="Generated QR" className="w-48 h-48 sm:w-64 sm:h-64 object-contain" />
                </div>
                <button 
                  onClick={() => handleDownload(generatedQr, activeTab)}
                  className="btn-secondary w-full"
                >
                  <Download className="w-4 h-4" /> Download QR Code
                </button>
              </motion.div>
            ) : (
              <div className="text-center relative z-10 text-slate-500 flex flex-col items-center">
                <div className="w-24 h-24 rounded-2xl border-2 border-dashed border-slate-700 flex items-center justify-center mb-4">
                  <QrCode className="w-10 h-10 text-slate-600" />
                </div>
                <p>Your generated QR code will appear here</p>
              </div>
            )}
          </div>

          {/* History */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-white">Your History</h2>
              <span className="text-sm bg-primary/20 text-primary px-3 py-1 rounded-full">{history.length} codes</span>
            </div>
            
            {loadingHistory ? (
              <div className="flex justify-center py-10"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
            ) : history.length === 0 ? (
              <div className="glass-card rounded-xl p-8 text-center text-slate-400 text-sm">
                You haven't generated any QR codes yet.
              </div>
            ) : (
              <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 no-scrollbar">
                <AnimatePresence>
                  {history.map((item) => (
                    <motion.div 
                      key={item._id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      className="glass-card rounded-xl p-4 flex gap-4 items-center group"
                    >
                      <div className="bg-white p-1 rounded-lg shrink-0">
                        <img src={item.imageUrl} alt="History QR" className="w-12 h-12 object-contain" />
                      </div>
                      <div className="flex-grow min-w-0">
                        <h4 className="text-white font-medium truncate">{item.type.toUpperCase()} Code</h4>
                        <p className="text-xs text-slate-400 truncate">{item.text}</p>
                      </div>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                          onClick={() => handleDownload(item.imageUrl, item.type)}
                          className="p-2 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => handleDelete(item._id)}
                          disabled={deletingId === item._id}
                          className="p-2 hover:bg-red-500/20 rounded-lg text-slate-300 hover:text-red-400 transition-colors"
                          title="Delete"
                        >
                          {deletingId === item._id ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

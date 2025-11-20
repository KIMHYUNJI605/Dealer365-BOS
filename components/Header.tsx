import React, { useState, useRef, useEffect } from 'react';
import { Bell, Menu, User, Search, ChevronDown, Settings, LogOut, Key, Shield, Camera, CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const langRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) setIsLangOpen(false);
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) setIsNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const languages = [
    { code: 'US', label: 'English (USA)', flag: '🇺🇸' },
    { code: 'KR', label: '한국어', flag: '🇰🇷' },
    { code: 'DE', label: 'Deutsch', flag: '🇩🇪' },
    { code: 'JP', label: '日本語', flag: '🇯🇵' },
    { code: 'FR', label: 'Français', flag: '🇫🇷' },
    { code: 'ES', label: 'Español', flag: '🇪🇸' },
    { code: 'CN', label: '简体中文', flag: '🇨🇳' },
    { code: 'AU', label: 'English (AU)', flag: '🇦🇺' },
    { code: 'IT', label: 'Italiano', flag: '🇮🇹' },
    { code: 'BR', label: 'Português', flag: '🇧🇷' },
    { code: 'RU', label: 'Русский', flag: '🇷🇺' },
    { code: 'SA', label: 'العربية', flag: '🇸🇦' },
  ];

  const notifications = [
    { id: 1, title: 'New Reservation', desc: 'Hyundai Downtown added a test drive.', time: '10m ago', type: 'info', icon: Info, color: 'text-blue-600 bg-blue-50' },
    { id: 2, title: 'System Maintenance', desc: 'Scheduled maintenance at 00:00 AM.', time: '1h ago', type: 'alert', icon: AlertCircle, color: 'text-amber-600 bg-amber-50' },
    { id: 3, title: 'Report Ready', desc: 'Monthly Sales Report is available.', time: '3h ago', type: 'success', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { id: 4, title: 'New User', desc: 'Welcome "John Doe" to the team.', time: '5h ago', type: 'info', icon: User, color: 'text-violet-600 bg-violet-50' },
  ];

  // Unified Popover Styles
  const popoverClasses = "absolute right-0 mt-2 bg-white rounded-xl shadow-2xl ring-1 ring-black/5 focus:outline-none z-50 overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right border border-neutral-100";

  return (
    <header className="h-16 bg-white border-b border-neutral-200 flex items-center justify-between px-4 md:px-6 fixed top-0 left-0 right-0 z-30 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-4">
        <button 
          onClick={onMenuToggle}
          className="p-2 hover:bg-neutral-100 rounded-md lg:hidden text-neutral-600 transition-colors"
        >
          <Menu size={24} />
        </button>
        
        {/* Brand Logo Area */}
        <div className="flex items-center gap-3 select-none">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-700 to-primary-900 rounded-lg flex items-center justify-center shadow-sm ring-1 ring-primary-900/10">
             <span className="text-white font-bold text-lg leading-none">D</span>
          </div>
          <span className="text-xl font-bold text-neutral-900 hidden md:block tracking-tight">
            Dealer<span className="text-primary-700">365</span>
          </span>
        </div>
      </div>

      {/* Global Search - Centered & Enhanced */}
      <div className="hidden md:flex flex-1 max-w-xl mx-8">
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-neutral-400 group-focus-within:text-primary-500 transition-colors" />
          </div>
          <input 
            type="text" 
            className="block w-full pl-10 pr-3 py-2 border border-neutral-200 rounded-lg leading-5 bg-neutral-50 text-neutral-900 placeholder-neutral-400 focus:outline-none focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500 sm:text-sm transition-all duration-200 shadow-sm" 
            placeholder="Search for reservations, dealers, or customers..." 
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
             <span className="text-xs text-neutral-400 border border-neutral-200 rounded px-1.5 py-0.5 bg-white">/</span>
          </div>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Language Selector */}
        <div className="relative" ref={langRef}>
          <button 
            onClick={() => setIsLangOpen(!isLangOpen)}
            className={`hidden lg:flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-full transition-all border ${isLangOpen ? 'bg-neutral-50 border-neutral-200 text-neutral-900' : 'border-transparent text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'}`}
          >
            <span className="text-lg leading-none">🇺🇸</span>
            <span className="hidden xl:inline">English (USA)</span>
            <ChevronDown size={14} className={`text-neutral-400 transition-transform duration-200 ${isLangOpen ? 'rotate-180' : ''}`} />
          </button>

          {isLangOpen && (
            <div className={`${popoverClasses} w-[420px]`}>
              <div className="px-4 py-3 border-b border-neutral-100 bg-neutral-50/50">
                <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Select Language</h3>
              </div>
              <div className="p-2 grid grid-cols-2 gap-1">
                {languages.map((lang) => (
                  <button 
                    key={lang.code}
                    className="flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-neutral-50 transition-colors group text-left"
                    onClick={() => setIsLangOpen(false)}
                  >
                    <span className="text-2xl leading-none filter drop-shadow-sm">{lang.flag}</span>
                    <span className="text-sm font-medium text-neutral-700 group-hover:text-neutral-900">{lang.label}</span>
                    {lang.code === 'US' && <CheckCircle2 size={14} className="ml-auto text-primary-600" />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="relative" ref={notifRef}>
          <button 
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className={`relative p-2.5 rounded-full transition-all ${isNotifOpen ? 'bg-neutral-100 text-neutral-900' : 'text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700'}`}
          >
            <Bell size={20} />
            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
          </button>

          {isNotifOpen && (
            <div className={`${popoverClasses} w-96`}>
              <div className="px-4 py-3 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
                <h3 className="font-semibold text-sm text-neutral-900">Notifications</h3>
                <button className="text-xs text-primary-600 hover:text-primary-700 font-medium">Mark all as read</button>
              </div>
              <div className="max-h-[400px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-200">
                {notifications.map((notif) => (
                  <div key={notif.id} className="px-4 py-3 hover:bg-neutral-50 transition-colors border-b border-neutral-50 last:border-0 cursor-pointer group relative">
                     {!notif.id && <div className="absolute top-4 right-4 w-2 h-2 bg-primary-500 rounded-full"></div>}
                     <div className="flex gap-3">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${notif.color}`}>
                           <notif.icon size={16} />
                        </div>
                        <div className="flex-1 space-y-0.5">
                           <p className="text-sm font-semibold text-neutral-800 group-hover:text-primary-700 transition-colors">{notif.title}</p>
                           <p className="text-xs text-neutral-500 line-clamp-2">{notif.desc}</p>
                           <p className="text-[10px] text-neutral-400 font-medium mt-1">{notif.time}</p>
                        </div>
                     </div>
                  </div>
                ))}
              </div>
              <div className="p-2 border-t border-neutral-100 bg-neutral-50">
                 <button className="w-full py-2 text-xs font-medium text-neutral-600 hover:text-neutral-900 transition-colors text-center">View all history</button>
              </div>
            </div>
          )}
        </div>

        {/* User Profile */}
        <div className="relative pl-2 md:pl-4" ref={profileRef}>
          <button 
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-3 group focus:outline-none p-1 pr-2 rounded-full hover:bg-neutral-50 transition-all border border-transparent hover:border-neutral-200"
          >
            <div className={`w-8 h-8 rounded-full border overflow-hidden flex items-center justify-center transition-all shadow-sm ${isProfileOpen ? 'ring-2 ring-primary-100 border-primary-200' : 'border-neutral-200'}`}>
                <div className="w-full h-full bg-neutral-100 flex items-center justify-center text-neutral-500">
                    <User size={16} />
                </div>
            </div>
            {/* Simplified Single Line Name */}
            <span className="hidden md:block text-sm font-semibold text-neutral-700 group-hover:text-neutral-900 transition-colors">
                .\admin
            </span>
            <ChevronDown size={14} className={`text-neutral-400 transition-transform duration-200 hidden md:block ${isProfileOpen ? 'rotate-180' : ''}`} />
          </button>

          {isProfileOpen && (
            <div className={`${popoverClasses} w-60`}>
              <div className="px-5 py-4 border-b border-neutral-100 bg-neutral-50/30">
                <p className="text-sm font-bold text-neutral-900">.\admin</p>
                <p className="text-xs text-neutral-500 mt-0.5">System Administrator</p>
              </div>
              
              <div className="p-1.5">
                <button className="w-full text-left px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-700 flex items-center gap-3 rounded-md transition-colors">
                    <Key size={16} className="text-neutral-400" />
                    Change password
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-700 flex items-center gap-3 rounded-md transition-colors">
                    <Shield size={16} className="text-neutral-400" />
                    Login attempts
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-700 flex items-center gap-3 rounded-md transition-colors">
                    <Camera size={16} className="text-neutral-400" />
                    Change profile picture
                </button>
                <button className="w-full text-left px-3 py-2 text-sm text-neutral-700 hover:bg-neutral-50 hover:text-primary-700 flex items-center gap-3 rounded-md transition-colors">
                    <Settings size={16} className="text-neutral-400" />
                    My settings
                </button>
              </div>
              
              <div className="border-t border-neutral-100 p-1.5 bg-neutral-50/50">
                <button className="w-full text-left px-3 py-2 text-sm text-rose-600 hover:bg-rose-50 hover:text-rose-700 flex items-center gap-3 rounded-md transition-colors font-medium">
                    <LogOut size={16} />
                    Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
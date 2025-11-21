
import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, User, ChevronDown, Settings, LogOut, Key, Shield, Camera, 
  CheckCircle2, AlertCircle, Info, Bell, Search, Mic, Clock, 
  FileText, Layout, FileSpreadsheet, Presentation
} from 'lucide-react';

interface HeaderProps {
  onMenuToggle: () => void;
}

const Header: React.FC<HeaderProps> = ({ onMenuToggle }) => {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  
  const langRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLDivElement>(null);
  
  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) setIsLangOpen(false);
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) setIsNotifOpen(false);
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) setIsProfileOpen(false);
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) setIsSearchFocused(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Using ISO codes for FlagCDN
  const languages = [
    { code: 'us', label: 'English (USA)' },
    { code: 'kr', label: '한국어' },
    { code: 'de', label: 'Deutsch' },
    { code: 'jp', label: '日本語' },
    { code: 'fr', label: 'Français' },
    { code: 'es', label: 'Español' },
    { code: 'cn', label: '简体中文' },
    { code: 'au', label: 'English (AU)' },
    { code: 'it', label: 'Italiano' },
    { code: 'br', label: 'Português' },
    { code: 'ru', label: 'Русский' },
    { code: 'sa', label: 'العربية' },
  ];

  // Standard Notification Data
  const notifications = [
    { id: 1, title: 'New Reservation', desc: 'Hyundai Downtown added a test drive.', time: '10m ago', type: 'info', icon: Info, color: 'text-blue-600 bg-blue-50' },
    { id: 2, title: 'System Maintenance', desc: 'Scheduled maintenance at 00:00 AM.', time: '1h ago', type: 'alert', icon: AlertCircle, color: 'text-amber-600 bg-amber-50' },
    { id: 3, title: 'Report Ready', desc: 'Monthly Sales Report is available.', time: '3h ago', type: 'success', icon: CheckCircle2, color: 'text-emerald-600 bg-emerald-50' },
    { id: 4, title: 'New User', desc: 'Welcome "John Doe" to the team.', time: '5h ago', type: 'info', icon: User, color: 'text-violet-600 bg-violet-50' },
  ];

  // Mock Search Data
  const recentSearches = ['ssc ui', 'Template', 'Proposal PPT'];
  const searchSites = [
      { title: 'Development Div (_D_DEV)', url: 'sites/SI', color: 'bg-rose-600' },
      { title: 'UIUX Designer Reference', url: 'sites/CarWiki/UIUX', color: 'bg-red-500' },
      { title: 'Dealer365 Project', url: 'sites/a_dealer365', color: 'bg-slate-600' },
  ];
  const searchFiles = [
      { title: 'New Pattern (1)', meta: 'Shared 3 hours ago', icon: FileSpreadsheet, color: 'text-green-600' },
      { title: 'Hyundai_LMS_Integrated_Project_Proposal_v2', meta: 'Opened 7 days ago', icon: Presentation, color: 'text-orange-600' },
  ];
  const searchPeople = [
      { name: 'Hoontack Oh', role: 'CEO' },
      { name: 'Woojin Lim', role: 'UX Lead' },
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

      {/* Advanced Global Search */}
      <div className="flex-1 max-w-2xl mx-auto hidden md:block px-8 relative" ref={searchRef}>
        <div className={`relative flex items-center w-full h-10 rounded-lg bg-neutral-100 border transition-all duration-200 ${isSearchFocused ? 'bg-white border-primary-500 ring-4 ring-primary-500/10 shadow-lg' : 'border-transparent'}`}>
            <Search className={`ml-3 transition-colors ${isSearchFocused ? 'text-primary-600' : 'text-neutral-400'}`} size={18} />
            <input 
                type="text" 
                placeholder="Search in SharePoint..." 
                className="flex-1 bg-transparent border-none focus:ring-0 text-sm px-3 text-neutral-800 placeholder-neutral-400 outline-none h-full w-full"
                onFocus={() => setIsSearchFocused(true)}
            />
            <div className="flex items-center pr-3 gap-2 text-neutral-400">
                <button className="p-1 hover:bg-neutral-100 rounded-full hover:text-primary-600 transition-colors" title="Voice Search">
                    <Mic size={18} />
                </button>
                <button className="p-1 hover:bg-neutral-100 rounded-full hover:text-primary-600 transition-colors" title="OCR Scan">
                    <Camera size={18} />
                </button>
            </div>
        </div>

        {/* Search Dropdown */}
        {isSearchFocused && (
            <div className="absolute top-full left-8 right-8 mt-2 bg-white rounded-xl shadow-2xl border border-neutral-100 overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-200">
                <div className="max-h-[600px] overflow-y-auto scrollbar-thin scrollbar-thumb-neutral-200 p-2">
                    
                    {/* Recent History */}
                    <div className="mb-2">
                        {recentSearches.map((item, i) => (
                            <button key={i} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-neutral-50 rounded-lg text-left group transition-colors">
                                <Clock size={16} className="text-neutral-400 group-hover:text-neutral-600" />
                                <span className="text-sm text-neutral-600 group-hover:text-neutral-900">{item}</span>
                            </button>
                        ))}
                    </div>

                    {/* Sites */}
                    <div className="mb-2">
                        <h4 className="px-3 py-1 text-xs font-semibold text-neutral-400 uppercase">Sites</h4>
                        {searchSites.map((site, i) => (
                            <button key={i} className="w-full flex items-start gap-3 px-3 py-2 hover:bg-neutral-50 rounded-lg text-left group transition-colors">
                                <div className={`w-8 h-8 rounded flex items-center justify-center shrink-0 ${site.color} text-white shadow-sm`}>
                                    <Layout size={16} />
                                </div>
                                <div className="overflow-hidden">
                                    <p className="text-sm font-medium text-neutral-800 truncate group-hover:text-primary-700">{site.title}</p>
                                    <p className="text-xs text-neutral-400 truncate">{site.url}</p>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* Files */}
                    <div className="mb-2">
                        <h4 className="px-3 py-1 text-xs font-semibold text-neutral-400 uppercase">Files</h4>
                        {searchFiles.map((file, i) => (
                            <button key={i} className="w-full flex items-start gap-3 px-3 py-2 hover:bg-neutral-50 rounded-lg text-left group transition-colors">
                                <div className="w-8 h-8 flex items-center justify-center shrink-0">
                                    <file.icon size={24} className={file.color} />
                                </div>
                                <div className="overflow-hidden">
                                    <p className="text-sm font-medium text-neutral-800 truncate group-hover:text-primary-700">{file.title}</p>
                                    <p className="text-xs text-neutral-400 truncate">{file.meta}</p>
                                </div>
                            </button>
                        ))}
                    </div>

                    {/* People */}
                    <div>
                        <h4 className="px-3 py-1 text-xs font-semibold text-neutral-400 uppercase">People</h4>
                        {searchPeople.map((person, i) => (
                            <button key={i} className="w-full flex items-center gap-3 px-3 py-2 hover:bg-neutral-50 rounded-lg text-left group transition-colors">
                                <div className="w-8 h-8 rounded-full bg-neutral-100 border border-neutral-200 flex items-center justify-center shrink-0 text-neutral-500">
                                    <User size={16} />
                                </div>
                                <div>
                                    <p className="text-sm font-medium text-neutral-800 group-hover:text-primary-700">{person.name}</p>
                                    <p className="text-xs text-neutral-400">{person.role}</p>
                                </div>
                            </button>
                        ))}
                    </div>

                </div>
                <div className="px-4 py-2 bg-neutral-50 border-t border-neutral-100 text-center">
                    <span className="text-xs text-neutral-400">Press Enter to search all results</span>
                </div>
            </div>
        )}
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2 md:gap-4">
        
        {/* Language Selector */}
        <div className="relative" ref={langRef}>
          <button 
            onClick={() => setIsLangOpen(!isLangOpen)}
            className={`hidden lg:flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-full transition-all border ${isLangOpen ? 'bg-neutral-50 border-neutral-200 text-neutral-900' : 'border-transparent text-neutral-600 hover:bg-neutral-50 hover:text-neutral-900'}`}
          >
            <img 
              src="https://flagcdn.com/w40/us.png" 
              srcSet="https://flagcdn.com/w80/us.png 2x"
              width="20" 
              height="15" 
              alt="English (USA)" 
              className="rounded-[2px] object-cover shadow-sm border border-neutral-100"
            />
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
                    <img 
                        src={`https://flagcdn.com/w40/${lang.code}.png`}
                        srcSet={`https://flagcdn.com/w80/${lang.code}.png 2x`}
                        width="24"
                        height="18"
                        alt={lang.label}
                        className="rounded-[3px] object-cover shadow-sm border border-neutral-200"
                    />
                    <span className="text-sm font-medium text-neutral-700 group-hover:text-neutral-900">{lang.label}</span>
                    {lang.code === 'us' && <CheckCircle2 size={14} className="ml-auto text-primary-600" />}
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
                {notifications.length > 0 ? (
                  notifications.map((notif) => {
                    const Icon = notif.icon;
                    return (
                    <div key={notif.id} className="px-4 py-3 hover:bg-neutral-50 transition-colors border-b border-neutral-50 last:border-0 cursor-pointer group relative">
                        {!notif.id && <div className="absolute top-4 right-4 w-2 h-2 bg-primary-500 rounded-full"></div>}
                        <div className="flex gap-3">
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${notif.color}`}>
                                {Icon && <Icon size={16} />}
                            </div>
                            <div className="flex-1 space-y-0.5">
                                <p className="text-sm font-semibold text-neutral-800 group-hover:text-primary-700 transition-colors">{notif.title}</p>
                                <p className="text-xs text-neutral-500 line-clamp-2">{notif.desc}</p>
                                <p className="text-[10px] text-neutral-400 font-medium mt-1">{notif.time}</p>
                            </div>
                        </div>
                    </div>
                    );
                })
                ) : (
                    <div className="p-8 text-center text-neutral-500">
                        <p className="text-sm">There is no notification.</p>
                    </div>
                )}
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

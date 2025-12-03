import React, { useState } from 'react';
import { AppTab, PreviewState } from './types';
import { 
  ProductExtractView, AdCompositeView, ProductPhotoView, TravelOnlineView, 
  AvatarView, TextToImageView, EditImageView, ImgToPromptView, TTSView, PosterCreator 
} from './features/FeatureViews';
import { PreviewModal } from './components/UI';
import { 
    IconScissors, IconLayout, IconCamera, IconPlaneTopView, 
    IconUser, IconType, IconEdit, IconFileText, IconMic, IconSparkles 
} from './components/Icons';

const App = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.ProductExtract);
  const [preview, setPreview] = useState<PreviewState>({ url: null, type: 'image' });

  const openPreview = (url: string, type: 'image' | 'audio') => setPreview({ url, type });
  const closePreview = () => setPreview({ url: null, type: 'image' });

  const navItems = [
      { id: AppTab.ProductExtract, icon: IconScissors, label: "Tách Sản Phẩm" },
      { id: AppTab.AdComposite, icon: IconLayout, label: "Ghép Ảnh Quảng Cáo" },
      { id: AppTab.ProductPhoto, icon: IconCamera, label: "Chụp Ảnh Sản Phẩm" },
      { id: AppTab.TravelOnline, icon: IconPlaneTopView, label: "Du Lịch Online" },
      { id: AppTab.Avatar, icon: IconUser, label: "Ảnh Đại Diện" },
      { id: AppTab.TextToImage, icon: IconType, label: "Tạo Ảnh Từ Văn Bản" },
      { id: AppTab.EditImage, icon: IconEdit, label: "Sửa Ảnh" },
      { id: AppTab.ImageToPrompt, icon: IconFileText, label: "Tạo Prompt Từ Ảnh" },
      { id: AppTab.TextToSpeech, icon: IconMic, label: "Văn Bản Thành Giọng Nói" },
      { id: AppTab.PosterCreator, icon: IconSparkles, label: "Tạo Ảnh Poster" },
  ];

  const props = { onOpenPreview: openPreview };

  return (
    <div className="flex flex-col h-screen w-full bg-[#111114] text-gray-200 overflow-hidden font-sans">
      
      {/* HEADER */}
      <header className="h-[72px] bg-[#0a0a0c] border-b border-gray-800 flex items-center justify-between px-6 shrink-0 z-20 shadow-md">
        <div className="flex items-center gap-4">
            {/* Logo */}
            <div className="w-12 h-12 rounded-full bg-[#0a0a0c] border border-white/20 shadow-[0_0_15px_#00ff9a] flex items-center justify-center relative overflow-hidden group">
                <div className="absolute inset-0 bg-[#00ff9a]/10 rounded-full animate-pulse"></div>
                <span className="text-xl font-bold text-white relative z-10 tracking-tight">PL</span>
            </div>
            <div className="flex flex-col">
                <h1 className="text-lg font-bold text-white leading-tight">Sáng Tạo Cùng AI</h1>
                <p className="text-xs font-semibold tracking-[0.2em] text-amber-400 mt-0.5">Write By Phuong Lee</p>
            </div>
        </div>

        {/* Center Pill */}
        <div className="hidden md:flex items-center justify-center px-8 py-3 rounded-full bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 border-2 border-cyan-300/80 shadow-[0_0_20px_rgba(56,189,248,0.7)]">
            <span className="text-slate-950 font-bold tracking-[0.15em] text-sm uppercase drop-shadow-sm">
                - TOOL PRO TẠO ẢNH ĐA NĂNG -
            </span>
        </div>

        <div className="w-32"></div> {/* Spacer for balance */}
      </header>

      {/* MAIN LAYOUT */}
      <div className="flex flex-1 overflow-hidden">
        
        {/* SIDEBAR */}
        <aside className="w-[260px] bg-[#111114] border-r border-gray-800 flex flex-col py-6 px-3 gap-2 overflow-y-auto custom-scrollbar shrink-0">
            {navItems.map((item) => {
                const isActive = activeTab === item.id;
                const Icon = item.icon;
                
                // Defined styles based on requirements
                const activeClasses = "bg-[#00f5ff]/10 border-[#00f5ff]/90 shadow-[0_0_25px_rgba(0,245,255,0.9)] text-white";
                const inactiveClasses = "bg-transparent border-transparent text-[#a6b4c3] hover:bg-[#00f5ff]/5 hover:border-[#00f5ff]/30 hover:shadow-[0_0_12px_rgba(0,245,255,0.3)]";

                return (
                    <button
                        key={item.id}
                        onClick={() => setActiveTab(item.id)}
                        className={`
                            flex items-center gap-3 px-4 py-2.5 rounded-full transition-all duration-200 border
                            ${isActive ? activeClasses : inactiveClasses}
                        `}
                    >
                        <Icon className="w-5 h-5 text-[#00f5ff]" />
                        <span className={`text-sm ${isActive ? 'font-bold' : 'font-medium'}`}>{item.label}</span>
                    </button>
                );
            })}
        </aside>

        {/* MAIN CONTENT AREA */}
        <main className="flex-1 bg-[#16161a] p-6 overflow-hidden">
             <div className="h-full max-w-[1600px] mx-auto animate-in fade-in slide-in-from-bottom-2 duration-500">
                 {/* 
                    FIX: We render ALL views but toggle visibility using 'hidden'.
                    This prevents unmounting and state loss when switching tabs.
                 */}
                 <div className={activeTab === AppTab.ProductExtract ? 'block h-full' : 'hidden'}>
                    <ProductExtractView {...props} />
                 </div>
                 <div className={activeTab === AppTab.AdComposite ? 'block h-full' : 'hidden'}>
                    <AdCompositeView {...props} />
                 </div>
                 <div className={activeTab === AppTab.ProductPhoto ? 'block h-full' : 'hidden'}>
                    <ProductPhotoView {...props} />
                 </div>
                 <div className={activeTab === AppTab.TravelOnline ? 'block h-full' : 'hidden'}>
                    <TravelOnlineView {...props} />
                 </div>
                 <div className={activeTab === AppTab.Avatar ? 'block h-full' : 'hidden'}>
                    <AvatarView {...props} />
                 </div>
                 <div className={activeTab === AppTab.TextToImage ? 'block h-full' : 'hidden'}>
                    <TextToImageView {...props} />
                 </div>
                 <div className={activeTab === AppTab.EditImage ? 'block h-full' : 'hidden'}>
                    <EditImageView {...props} />
                 </div>
                 <div className={activeTab === AppTab.ImageToPrompt ? 'block h-full' : 'hidden'}>
                    <ImgToPromptView {...props} />
                 </div>
                 <div className={activeTab === AppTab.TextToSpeech ? 'block h-full' : 'hidden'}>
                    <TTSView {...props} />
                 </div>
                 <div className={activeTab === AppTab.PosterCreator ? 'block h-full' : 'hidden'}>
                    <PosterCreator {...props} />
                 </div>
             </div>
        </main>
      </div>

      {/* MODAL */}
      <PreviewModal preview={preview} onClose={closePreview} />
    </div>
  );
};

export default App;
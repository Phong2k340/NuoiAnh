import React, { useState, useRef } from 'react';
import { Sparkles, RefreshCw, Heart, Wallet, Share2 } from 'lucide-react';
import { generatePersuasiveReason } from './services/geminiService';
import { PaymentSection } from './components/PaymentSection';
import { Button } from './components/Button';
import { GoalProgress } from './components/GoalProgress';
import { StorySection } from './components/StorySection';
import { PAYMENT_METHODS, INITIAL_GOAL, INITIAL_STORY } from './constants';
import { GeneratedReason, LoadingState, CampaignGoal, Story } from './types';

function App() {
  const [reason, setReason] = useState<GeneratedReason>({
    text: "Hiện tại ví anh đang trống, nhưng lòng anh thì rộng mở đón nhận tình cảm (và ting ting) từ em! 🥺",
    emoji: "💸"
  });
  const [loadingState, setLoadingState] = useState<LoadingState>(LoadingState.IDLE);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // App State for features
  const [goal, setGoal] = useState<CampaignGoal>(INITIAL_GOAL);
  const [story, setStory] = useState<Story>(INITIAL_STORY);

  const resultRef = useRef<HTMLDivElement>(null);

  const fetchNewReason = async () => {
    setLoadingState(LoadingState.LOADING);
    const result = await generatePersuasiveReason();
    setReason(result);
    setLoadingState(LoadingState.SUCCESS);
  };

  const handleShare = async () => {
    const textToShare = `${reason.text} ${reason.emoji}\n\nMục tiêu: ${goal.currentAmount}/${goal.targetAmount}\nỦng hộ tui tại: Nuôi Anh 🥺`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: 'Nuôi Anh 🥺',
          text: textToShare,
          url: window.location.href
        });
      } else {
        await navigator.clipboard.writeText(textToShare);
        showToast("Đã copy văn mẫu!");
      }
    } catch (error) {
      console.log('Error sharing', error);
    }
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-pink-200">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-gray-800 text-white px-4 py-2 rounded-full shadow-lg text-sm font-medium flex items-center gap-2">
            <Sparkles size={16} className="text-yellow-400" />
            {toastMessage}
          </div>
        </div>
      )}

      {/* Header */}
      <header className="pt-8 pb-4 px-6 text-center">
        <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent drop-shadow-sm mb-2">
          Nuôi Anh 🥺
        </h1>
        <p className="text-gray-500 font-medium">Quỹ bảo trợ sự đáng yêu & nghèo khó</p>
      </header>

      <main className="flex-grow container mx-auto px-4 py-8 max-w-3xl flex flex-col gap-10">
        
        {/* Goal Section */}
        <section>
          <GoalProgress goal={goal} onUpdateGoal={setGoal} />
        </section>

        {/* Generator Section */}
        <section className="relative">
          <div className="absolute -top-10 -left-10 w-20 h-20 bg-pink-200 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute top-20 -right-10 w-32 h-32 bg-purple-200 rounded-full blur-3xl opacity-50"></div>

          <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-[2rem] p-8 shadow-2xl relative z-10 text-center transition-all duration-500">
            <div className="inline-block bg-white p-4 rounded-full shadow-lg mb-6 -mt-16 border-4 border-pink-50">
              <span className="text-5xl animate-pulse">{reason.emoji}</span>
            </div>
            
            <div ref={resultRef} className="min-h-[100px] flex items-center justify-center mb-8">
              <p className="text-xl md:text-2xl font-bold text-gray-700 leading-relaxed italic">
                "{reason.text}"
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={fetchNewReason} 
                isLoading={loadingState === LoadingState.LOADING}
                className="w-full sm:w-auto"
              >
                <RefreshCw size={20} className={loadingState === LoadingState.LOADING ? "animate-spin" : ""} />
                Xin lý do khác
              </Button>
              
              <Button 
                variant="secondary" 
                onClick={handleShare}
                className="w-full sm:w-auto text-gray-600"
              >
                <Share2 size={20} />
                Copy văn
              </Button>
            </div>
            
            <p className="mt-4 text-xs text-gray-400">
              *AI Gemini nặn chữ, độ sát thương cực cao
            </p>
          </div>
        </section>

        {/* Story Section */}
        <section>
          <StorySection story={story} onUpdateStory={setStory} />
        </section>

        {/* Donation Info Section */}
        <section className="space-y-6">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="h-px bg-gray-300 w-12"></div>
            <h2 className="text-2xl font-bold text-gray-600 flex items-center gap-2">
              <Wallet size={24} className="text-primary" />
              Cổng Donate
            </h2>
            <div className="h-px bg-gray-300 w-12"></div>
          </div>

          <PaymentSection methods={PAYMENT_METHODS} />

          <div className="text-center mt-8 p-6 bg-white/40 rounded-2xl border border-white">
            <p className="text-gray-600 text-sm">
              Mọi sự đóng góp dù là ly trà đá cũng sẽ được ghi nhận vào <span className="font-bold text-primary">trái tim</span> (và dạ dày) của anh. 
              <br/>Chúc em một ngày siêu cấp đáng yêu! ❤️
            </p>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-400 text-sm">
        <div className="flex justify-center items-center gap-1 mb-1">
          Made with <Heart size={12} className="text-red-400 fill-red-400" /> and empty pockets
        </div>
        <p>© 2024 Nuôi Anh Project</p>
      </footer>
    </div>
  );
}

export default App;
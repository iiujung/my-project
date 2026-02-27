import React, { useState } from 'react';
import {
  ThumbsUp,
  ThumbsDown,
  Download,
  Bookmark,
  Share2,
  Play,
  ChevronDown,
  CheckCircle2,
  FileText,
  BookOpen,
  PlayCircle,
  ListVideo,
  Clock
} from 'lucide-react';

export default function App() {
  const [hasVoted, setHasVoted] = useState(false);
  const [showFullDesc, setShowFullDesc] = useState(false);
  const [showPlaylist, setShowPlaylist] = useState(false);
  const [activeTab, setActiveTab] = useState('article');

  // 模擬投票數據
  const pollOptions = [
    { id: 1, text: '免運券或回饋：沒免運我就不買', percentage: 46 },
    { id: 2, text: '長尾商品多：找怪東西只有蝦皮有', percentage: 7 },
    { id: 3, text: '店到店佈局：比超商取件更方便', percentage: 29 },
    { id: 4, text: '介面好用：已經習慣了懶得換', percentage: 18 },
  ];

  // 模擬頻道其他影片
  const channelVideos = [
    { id: 1, title: '向周直摳中》發表會前全看壞，iPhone17備貨量卻創三年新高？', duration: '15:47', img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 2, title: '市場不看好，玉山金仍豪砸400億買三商壽！沒富爸爸的根基生變？', duration: '12:14', img: 'https://images.unsplash.com/photo-1591696205602-2f950c417cb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 3, title: '聯發科真能挑戰輝達、威脅博通嗎？解密台灣IC設計王的AI轉型', duration: '18:20', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
    { id: 4, title: '低薪、高房價、健保崩潰，誰來治？台灣不是進步神速嗎？', duration: '22:05', img: 'https://images.unsplash.com/photo-1472289065668-ce650ac443d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&q=80' },
  ];

  // 模擬頁籤文章
  const tabArticles = [
    { id: 1, title: '15年來最強！中研院估今年經濟成長率衝7.41%，為何民眾無感？', source: '中央社', time: '2小時前', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 2, title: '新加坡和平指數亞洲第一，但好生活的代價是「全景監獄」？', source: '商周評論', time: '5小時前', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 3, title: '台日棒球國際交流賽12/24開打！賽程時間、售票資訊一次看', source: '運動專欄', time: '1天前', img: 'https://images.unsplash.com/photo-1508344928928-7165b67de128?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  ];

  // 模擬頁籤影音
  const tabVideos = [
    { id: 1, title: '連Lisa都推：破千億市值全靠炒作？泡泡瑪特能紅多久？', duration: '09:24', img: 'https://images.unsplash.com/photo-1605369572399-05d8d64a0f6e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 2, title: '《第七彈》三大關鍵字，解讀下半年投資趨勢', duration: '08:01', img: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
    { id: 3, title: '美國製造免稅金牌！台積電股價創新高還能買嗎？', duration: '13:57', img: 'https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-red-500/30">
      {/* 模擬導覽列 */}
      <nav className="sticky top-0 z-50 flex items-center justify-between px-6 py-4 bg-white/90 backdrop-blur-md border-b border-slate-200 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="text-red-600 font-black text-2xl tracking-tighter">商周</div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-500">
            <span className="hover:text-slate-900 cursor-pointer transition-colors">活動報名</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">商品銷售</span>
            <span className="hover:text-slate-900 cursor-pointer transition-colors">回到商周</span>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">會員登入</button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto px-4 py-6 md:py-8">

        {/* 麵包屑導覽 */}
        <div className="text-sm text-slate-500 mb-4 flex items-center gap-2 font-medium">
          <span className="hover:text-slate-800 cursor-pointer">首頁</span>
          <span>/</span>
          <span className="hover:text-slate-800 cursor-pointer">懂商業 看商周</span>
          <span>/</span>
          <span className="text-slate-800">科技電商</span>
        </div>

        {/* 1. 核心影音區 (影片區域保持深色以維持觀影沉浸感) */}
        <div className="w-full aspect-video bg-black rounded-2xl overflow-hidden relative group cursor-pointer border border-slate-200 shadow-xl">
          {/* 模擬影片封面 */}
          <img
            src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Video Thumbnail"
            className="w-full h-full object-cover opacity-70 group-hover:opacity-50 transition-opacity duration-500"
          />
          {/* 漸層疊加 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

          {/* 播放按鈕置中 */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 bg-red-600/90 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(220,38,38,0.4)] group-hover:scale-110 group-hover:bg-red-500 transition-all duration-300 backdrop-blur-sm">
              <Play className="w-10 h-10 text-white ml-2" fill="currentColor" />
            </div>
          </div>
        </div>

        {/* 2. 影片資訊與互動區 */}
        <div className="mt-6 flex flex-col lg:flex-row gap-6 justify-between items-start border-b border-slate-200 pb-8">
          <div className="flex-1 space-y-4">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-slate-900">
              越補貼免運反賺越多？店到店數贏萊爾富！看懂蝦皮如何稱霸台灣十年、交易額穩居電商第一
            </h1>

            <div className="flex items-center gap-4 text-sm text-slate-500">
              <span className="bg-slate-100 px-3 py-1 rounded-full text-slate-700 font-semibold border border-slate-200">懂商業 看商周 Ep.116</span>
              <span>6,853 次觀看</span>
              <span>•</span>
              <span>2025/12/20</span>
            </div>

            {/* 收納式簡介 */}
            <div className="bg-white rounded-xl p-4 text-sm text-slate-700 leading-relaxed border border-slate-200 shadow-sm">
              <p className={showFullDesc ? "" : "line-clamp-2"}>
                看完這支影片，你會知道：<br />
                1) 明明電商平台這麼多，為什麼大家買東西的時候還是會打開蝦皮？<br />
                2) 免運券、店到店、短影音，蝦皮如何打造讓賣家離不開的生態系？台灣本土電商又該如何應對這場長期抗戰？
              </p>
              <button
                onClick={() => setShowFullDesc(!showFullDesc)}
                className="mt-2 text-slate-500 hover:text-slate-800 font-bold flex items-center gap-1 transition-colors"
              >
                {showFullDesc ? '顯示較少' : '顯示完整內容'} <ChevronDown className={`w-4 h-4 transition-transform ${showFullDesc ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* 互動按鈕區 (改為白色質感按鈕) */}
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 text-slate-700 px-4 py-2.5 rounded-full font-medium transition-colors">
              <ThumbsUp className="w-4 h-4" /> 123
              <div className="w-[1px] h-4 bg-slate-300 mx-1"></div>
              <ThumbsDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 text-slate-700 p-2.5 rounded-full transition-colors" title="下載">
              <Download className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 text-slate-700 p-2.5 rounded-full transition-colors" title="收藏">
              <Bookmark className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 bg-white border border-slate-200 shadow-sm hover:bg-slate-50 text-slate-700 p-2.5 rounded-full transition-colors" title="分享">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 更新：頻道介紹與其他集數 */}
        <div className="mt-6 bg-white border border-slate-200 shadow-sm rounded-2xl p-5 lg:p-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
            {/* 左側：頻道頭像與介紹 */}
            <div className="flex gap-4 items-start">
              {/* 原型 Avatar */}
              <div className="w-14 h-14 shrink-0 rounded-full overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="頻道頭像"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-1.5">
                  <h3 className="font-bold text-lg text-slate-900">懂商業 看商周</h3>
                  <CheckCircle2 className="w-4 h-4 text-blue-500" fill="currentColor" stroke="white" />
                </div>
                <p className="text-sm text-slate-600 mt-1.5 max-w-3xl leading-relaxed">
                  用最白話的方式，為你拆解熱門時事背後的商業邏輯，看懂企業的致勝關鍵與產業脈動。跟著我們一起提升商業思維，掌握市場先機。每週二、四固定更新。
                </p>
              </div>
            </div>

            {/* 右側：展開/收合播放清單按鈕 */}
            <button
              onClick={() => setShowPlaylist(!showPlaylist)}
              className="shrink-0 flex items-center justify-center gap-2 px-5 py-2.5 bg-white border border-slate-200 shadow-sm rounded-full text-sm font-bold text-slate-700 hover:bg-slate-50 hover:text-red-600 transition-colors w-full md:w-auto"
            >
              <ListVideo className="w-4 h-4" />
              <span>{showPlaylist ? '收起其他集數' : '觀看其他集數'}</span>
              <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${showPlaylist ? 'rotate-180' : ''}`} />
            </button>
          </div>

          {/* 播放清單展開區 */}
          <div className={`grid transition-all duration-300 ease-in-out ${showPlaylist ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
            <div className="overflow-hidden">
              <div className="mt-5 pt-5 border-t border-slate-100 flex gap-4 overflow-x-auto pb-4 snap-x scrollbar-hide">
                {channelVideos.map(video => (
                  <a key={video.id} href="#" className="min-w-[240px] md:min-w-[280px] group snap-start">
                    <div className="relative aspect-video rounded-xl overflow-hidden mb-3 bg-slate-100">
                      <img src={video.img} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute bottom-2 right-2 bg-black/80 px-1.5 py-0.5 rounded text-[10px] text-white font-medium">
                        {video.duration}
                      </div>
                    </div>
                    <h4 className="text-sm font-bold text-slate-800 line-clamp-2 group-hover:text-red-600 transition-colors">
                      {video.title}
                    </h4>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 3. 延伸內容 雙欄佈局 (Bento Box + 頁籤) */}
        <div className="mt-12 mb-20">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-1.5 h-6 bg-red-600 rounded-full"></div>
            <h2 className="text-xl font-bold text-slate-900">為您精選的延伸資源</h2>
            <span className="text-sm text-slate-500 ml-2 font-medium">深入了解本集主題</span>
          </div>

          <div className="flex flex-col lg:flex-row gap-6">
            {/* 左側：精選互動 (佔 1/2) */}
            <div className="lg:w-1/2 flex flex-col">

              {/* Bento 1: 互動投票 */}
              <div className="bg-white border border-slate-200 shadow-sm rounded-2xl p-6 flex flex-col relative overflow-hidden group h-full">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/5 rounded-full blur-3xl -mr-10 -mt-10"></div>

                <div className="flex items-center justify-between mb-4 relative z-10">
                  <span className="text-xs font-bold tracking-widest text-red-500 uppercase">Audience Poll</span>
                  <span className="text-xs text-slate-600 bg-slate-100 px-2 py-1 rounded-md font-medium">135 人已投</span>
                </div>

                <h3 className="text-lg font-bold text-slate-900 mb-6 relative z-10 leading-snug">
                  您認為蝦皮即便手續費漲價、廣告變多，仍讓台灣人「離不開」的最強護城河是什麼？
                </h3>

                <div className="space-y-3 flex-1 relative z-10">
                  {pollOptions.map((option) => (
                    <button
                      key={option.id}
                      onClick={() => setHasVoted(true)}
                      disabled={hasVoted}
                      className={`w-full text-left relative overflow-hidden rounded-xl border transition-all duration-300
                        ${hasVoted
                          ? 'border-slate-200 bg-slate-50 cursor-default p-3'
                          : 'border-slate-200 bg-white shadow-sm hover:bg-slate-50 hover:border-slate-300 p-4'}`}
                    >
                      {hasVoted && (
                        <div
                          className="absolute left-0 top-0 bottom-0 bg-slate-200 z-0 transition-all duration-1000 ease-out"
                          style={{ width: `${option.percentage}%` }}
                        ></div>
                      )}
                      <div className="relative z-10 flex justify-between items-center">
                        <span className={`text-sm font-medium ${hasVoted ? 'text-slate-800' : 'text-slate-700'}`}>
                          {option.text}
                        </span>
                        {hasVoted && (
                          <span className="text-sm font-bold text-slate-900 ml-4">{option.percentage}%</span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>

                {hasVoted && (
                  <div className="mt-6 flex items-center justify-center gap-2 text-sm text-green-600 font-bold animate-fade-in relative z-10">
                    <CheckCircle2 className="w-4 h-4" /> 感謝您的參與
                  </div>
                )}
              </div>
            </div>

            {/* 右側：延伸閱讀頁籤 (佔 1/2) */}
            <div className="lg:w-1/2 bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden flex flex-col h-fit">
              {/* 頁籤切換 */}
              <div className="flex border-b border-slate-200">
                <button
                  onClick={() => setActiveTab('article')}
                  className={`flex-1 py-3.5 text-sm font-bold flex items-center justify-center gap-2 transition-colors relative
                    ${activeTab === 'article' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700 bg-slate-50'}`}
                >
                  <FileText className="w-4 h-4" />
                  相關文章
                  {activeTab === 'article' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"></div>}
                </button>
                <button
                  onClick={() => setActiveTab('video')}
                  className={`flex-1 py-3.5 text-sm font-bold flex items-center justify-center gap-2 transition-colors relative border-l border-slate-200
                    ${activeTab === 'video' ? 'text-slate-900' : 'text-slate-500 hover:text-slate-700 bg-slate-50'}`}
                >
                  <PlayCircle className="w-4 h-4" />
                  相關影音
                  {activeTab === 'video' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600"></div>}
                </button>
              </div>

              {/* 列表內容 */}
              <div className="p-4 flex flex-col gap-4">
                {activeTab === 'article' ? (
                  tabArticles.map(article => (
                    <a key={article.id} href="#" className="flex gap-3 group items-start">
                      <div className="w-24 aspect-video rounded-lg overflow-hidden shrink-0 bg-slate-100">
                        <img src={article.img} alt={article.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-red-600 transition-colors">
                          {article.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1.5 text-[10px] text-slate-500 font-medium">
                          <span>{article.source}</span>
                          <span>•</span>
                          <span>{article.time}</span>
                        </div>
                      </div>
                    </a>
                  ))
                ) : (
                  tabVideos.map(video => (
                    <a key={video.id} href="#" className="flex gap-3 group items-start">
                      <div className="w-24 aspect-video rounded-lg overflow-hidden shrink-0 relative bg-slate-100">
                        <img src={video.img} alt={video.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute bottom-1 right-1 bg-black/80 px-1 py-0.5 rounded text-[8px] text-white font-medium">
                          {video.duration}
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-bold text-slate-800 line-clamp-2 leading-snug group-hover:text-red-600 transition-colors">
                          {video.title}
                        </h4>
                        <div className="flex items-center gap-1 mt-1.5 text-[10px] text-slate-500 font-medium">
                          <Clock className="w-3 h-3" />
                          <span>觀看影音</span>
                        </div>
                      </div>
                    </a>
                  ))
                )}

                <a href="#" className="mt-2 text-center text-xs font-bold text-slate-500 hover:text-red-600 transition-colors py-2.5 bg-slate-50 rounded-lg border border-slate-100">
                  查看更多{activeTab === 'article' ? '文章' : '影音'}
                </a>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

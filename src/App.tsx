import React, { useState, useRef, useEffect, useCallback } from 'react';
import { BookOpen, Lightbulb, AlertCircle, CheckCircle2, GraduationCap, ArrowRight, ChevronRight, LayoutGrid, CheckSquare, Square, Sparkles, RefreshCw, ExternalLink, Book, Network, Zap, MousePointer2, Target } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';
import { getMathConceptSummary } from './services/geminiService';
import { MATH_CURRICULUM } from './constants';
import type { MathCategory, MathSubCategory } from './constants';

interface RecommendedConcept {
  name: string;
  difficulty: number;
  path: string;
  categoryTitle: string;
  subCategoryTitle: string;
}

const DifficultyStars = ({ level }: { level: number }) => {
  return (
    <div className="flex gap-0.5 text-amber-400" title={`난이도: ${level}/5`}>
      {[...Array(5)].map((_, i) => (
        <span key={i} className="text-[10px]">
          {i < level ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
};

const MathLoader = () => {
  const symbols = ['π', 'Σ', '√', '∞', '∫', '∆', '≈'];
  
  return (
    <div className="relative w-32 h-32 flex items-center justify-center">
      {/* Central Book Icon */}
      <motion.div
        animate={{
          scale: [1, 1.1, 1],
          rotateY: [0, 180, 360],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="z-10 text-indigo-600"
      >
        <BookOpen className="w-12 h-12" />
      </motion.div>

      {/* Orbiting Symbols */}
      {symbols.map((symbol, i) => (
        <motion.div
          key={i}
          className="absolute text-indigo-400 font-serif font-bold text-xl"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 1, 0],
            x: [
              0,
              Math.cos((i * 2 * Math.PI) / symbols.length) * 50,
              Math.cos((i * 2 * Math.PI) / symbols.length) * 60
            ],
            y: [
              0,
              Math.sin((i * 2 * Math.PI) / symbols.length) * 50,
              Math.sin((i * 2 * Math.PI) / symbols.length) * 60
            ],
            scale: [0.5, 1.2, 0.5],
            rotate: [0, 360],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            delay: i * 0.4,
            ease: "easeInOut"
          }}
        >
          {symbol}
        </motion.div>
      ))}
      
      {/* Pulsing Rings */}
      {[...Array(2)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            scale: [1, 2],
            opacity: [0.3, 0],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            delay: i * 1,
            ease: "easeOut"
          }}
          className="absolute w-12 h-12 border border-indigo-200 rounded-full"
        />
      ))}
    </div>
  );
};

const MathInsights = () => {
  const insights = [
    {
      title: "0의 발견",
      content: "0은 단순한 '없음'이 아니라 자릿수를 나타내는 강력한 도구입니다. 인도에서 처음 체계화되었습니다.",
      icon: "💡"
    },
    {
      title: "황금비 (1.618)",
      content: "피보나치 수열에서 파생된 이 비율은 자연, 예술, 건축에서 가장 아름다운 비율로 꼽힙니다.",
      icon: "✨"
    },
    {
      title: "소수의 신비",
      content: "1과 자기 자신만으로 나누어지는 소수는 현대 암호학의 핵심 원리입니다.",
      icon: "🔒"
    },
    {
      title: "무한대 (∞)",
      content: "무한대는 숫자가 아니라 끝없이 커지는 '상태'를 의미합니다. 칸토어는 무한에도 크기가 다르다는 것을 증명했습니다.",
      icon: "🌌"
    }
  ];

  const [currentInsight, setCurrentInsight] = useState(0);

  useEffect(() => {
    // Calculate an index based on the current date to change daily
    const today = new Date();
    const dateString = today.getFullYear().toString() + (today.getMonth() + 1).toString() + today.getDate().toString();
    const dateHash = Array.from(dateString).reduce((acc, char) => acc + char.charCodeAt(0), 0);
    setCurrentInsight(dateHash % insights.length);
  }, []);

  return (
    <section className="mt-2 mb-8 px-4">
      {/* Insight Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
          <Sparkles className="w-32 h-32 text-indigo-600" />
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <span className="bg-indigo-100 text-indigo-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">Today's Insight</span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>
          
          <AnimatePresence mode="wait">
            <motion.div
              key={currentInsight}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="min-h-[100px]"
            >
              <div className="flex items-start gap-4">
                <span className="text-4xl">{insights[currentInsight].icon}</span>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">{insights[currentInsight].title}</h3>
                  <p className="text-slate-600 leading-relaxed">{insights[currentInsight].content}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex gap-1 mt-6">
            {insights.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentInsight(i)}
                className={`h-1 rounded-full transition-all ${i === currentInsight ? 'w-8 bg-indigo-600' : 'w-2 bg-slate-200'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default function App() {
  const [loading, setLoading] = useState(false);
  const [currentSummary, setCurrentSummary] = useState<string | null>(null);
  const [recommendations, setRecommendations] = useState<RecommendedConcept[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<MathCategory | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<MathSubCategory | null>(null);
  const [currentConcept, setCurrentConcept] = useState<string>('');
  const [currentPath, setCurrentPath] = useState<{cat: string, sub: string}>({ cat: '', sub: '' });
  const resultRef = useRef<HTMLDivElement>(null);

  const generateRecommendations = useCallback(() => {
    const allConcepts: RecommendedConcept[] = [];
    MATH_CURRICULUM.forEach(cat => {
      cat.subCategories.forEach(sub => {
        sub.concepts.forEach(concept => {
          allConcepts.push({
            name: concept.name,
            difficulty: concept.difficulty,
            path: `${cat.title} > ${sub.title}`,
            categoryTitle: cat.title,
            subCategoryTitle: sub.title
          });
        });
      });
    });

    const shuffled = [...allConcepts].sort(() => 0.5 - Math.random());
    setRecommendations(shuffled.slice(0, 5));
  }, []);

  useEffect(() => {
    generateRecommendations();
  }, [generateRecommendations]);

  const handleConceptSelect = async (concept: string, pathInfo?: {cat: string, sub: string}) => {
    if (loading) return;
    setCurrentConcept(concept);
    
    // Set path info for book recommendations
    if (pathInfo) {
      setCurrentPath(pathInfo);
    } else if (selectedCategory && selectedSubCategory) {
      setCurrentPath({ cat: selectedCategory.title, sub: selectedSubCategory.title });
    } else {
      // Fallback: find path if not provided (e.g. from recommendations)
      const found = recommendations.find(r => r.name === concept);
      if (found) {
        setCurrentPath({ cat: found.categoryTitle, sub: found.subCategoryTitle });
      }
    }

    setLoading(true);
    setError(null);
    setCurrentSummary(null);

    try {
      const summary = await getMathConceptSummary(concept);
      setCurrentSummary(summary);
      
      setTimeout(() => {
        resultRef.current?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      setError(err instanceof Error ? err.message : '알 수 없는 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  const resetSelection = () => {
    setSelectedCategory(null);
    setSelectedSubCategory(null);
    setCurrentSummary(null);
  };

  const getYes24Link = (bookName: string) => {
    const query = `${currentPath.cat} ${currentPath.sub} ${bookName}`;
    return `https://www.yes24.com/Product/Search?query=${encodeURIComponent(query)}`;
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetSelection}>
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <GraduationCap className="text-white w-5 h-5" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Math Concept Master</h1>
          </div>
          <div className="hidden sm:flex items-center gap-4">
             <button 
              onClick={resetSelection}
              className="text-sm font-medium text-slate-600 hover:text-indigo-600 transition-colors"
             >
               과정 선택
             </button>
             <div className="text-xs font-medium text-slate-500 bg-slate-100 px-2 py-1 rounded-full uppercase tracking-wider">
              AI Study Assistant
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-4 md:py-6">
        {/* Hero Section */}
        <section className="text-center mb-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-extrabold text-slate-900 mb-2 tracking-tight"
          >
            {selectedCategory 
              ? (selectedSubCategory ? `${selectedCategory.title} > ${selectedSubCategory.title}` : selectedCategory.title)
              : "학습할 과정을 선택해 주세요"}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-slate-600 max-w-2xl mx-auto text-sm"
        >
            {selectedSubCategory 
              ? "아래 개념 중 궁금한 것을 클릭하면 AI가 상세히 정리해 드립니다."
              : "초등학교부터 고등 수학 전 범위까지 체계적으로 학습해 보세요."}
          </motion.p>
        </section>

        {(!selectedCategory && !currentSummary && !loading) && <MathInsights />}

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          {/* Main Content Area */}
          <div className={`${(selectedCategory || currentSummary || loading) ? 'lg:col-span-4' : 'lg:col-span-3'} order-1`}>
            <AnimatePresence mode="wait">
              {!selectedCategory && !currentSummary && !loading ? (
                <motion.div 
                  key="categories"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="grid grid-cols-1 md:grid-cols-2 gap-4"
                >
                  {MATH_CURRICULUM.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat)}
                      className="bg-white border border-slate-200 p-3 rounded-xl text-left hover:border-indigo-500 hover:shadow-md transition-all group"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="text-3xl">{cat.icon}</div>
                        <ChevronRight className="text-slate-300 group-hover:text-indigo-500 transition-colors" />
                      </div>
                      <h3 className="text-lg font-bold text-slate-800 mb-1">{cat.title}</h3>
                      <p className="text-sm text-slate-500">
                        {cat.subCategories.map(s => s.title).join(', ')}
                      </p>
                    </button>
                  ))}
                </motion.div>
              ) : selectedCategory && !selectedSubCategory && !currentSummary && !loading ? (
                <motion.div 
                  key="subcategories"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <button 
                    onClick={() => setSelectedCategory(null)}
                    className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors mb-4"
                  >
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    전체 과정으로 돌아가기
                  </button>
                  <div className="grid grid-cols-1 gap-4">
                    {selectedCategory.subCategories.map((sub) => (
                      <button
                        key={sub.title}
                        onClick={() => setSelectedSubCategory(sub)}
                        className="bg-white border border-slate-200 p-6 rounded-2xl text-left hover:border-indigo-500 hover:shadow-sm transition-all flex items-center justify-between group"
                      >
                        <div>
                          <h4 className="font-bold text-slate-800 text-lg">{sub.title}</h4>
                          <p className="text-sm text-slate-500 mt-1">{sub.concepts.length}개의 주요 개념</p>
                        </div>
                        <ChevronRight className="text-slate-300 group-hover:text-indigo-500" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : selectedSubCategory && !currentSummary && !loading ? (
                <motion.div 
                  key="concepts"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="space-y-6"
                >
                  <button 
                    onClick={() => setSelectedSubCategory(null)}
                    className="flex items-center gap-2 text-sm font-semibold text-indigo-600 hover:text-indigo-700 transition-colors mb-4"
                  >
                    <ArrowRight className="w-4 h-4 rotate-180" />
                    {selectedCategory?.title} 목록으로 돌아가기
                  </button>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedSubCategory.concepts.map((concept) => (
                      <button
                        key={concept.name}
                        onClick={() => handleConceptSelect(concept.name)}
                        className="bg-white border border-slate-200 p-4 rounded-2xl text-left hover:bg-indigo-50 hover:border-indigo-200 transition-all flex items-center justify-between group"
                      >
                        <div className="flex items-center gap-3">
                          <div className="shrink-0">
                            <Square className="w-5 h-5 text-slate-300 group-hover:hidden" />
                            <CheckSquare className="w-5 h-5 text-indigo-500 hidden group-hover:block" />
                          </div>
                          <span className="font-medium text-slate-700 group-hover:text-indigo-700">{concept.name}</span>
                        </div>
                        <div className="shrink-0">
                          <DifficultyStars level={concept.difficulty} />
                        </div>
                      </button>
                    ))}
                  </div>
                </motion.div>
              ) : loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="bg-white border border-slate-200 rounded-3xl p-12 flex flex-col items-center justify-center text-center space-y-6"
                >
                  <MathLoader />
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">{currentConcept} 개념을 정리하고 있습니다</h3>
                    <p className="text-slate-500">AI가 수학의 핵심을 파헤치는 중입니다...</p>
                  </div>
                </motion.div>
              ) : error ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-red-50 border border-red-100 rounded-3xl p-8 flex items-start gap-4"
                >
                  <AlertCircle className="text-red-500 w-6 h-6 shrink-0 mt-1" />
                  <div>
                    <h3 className="text-lg font-bold text-red-800">오류가 발생했습니다</h3>
                    <p className="text-red-600">{error}</p>
                    <button 
                      onClick={() => handleConceptSelect(currentConcept)}
                      className="mt-4 text-sm font-semibold text-red-700 underline underline-offset-4"
                    >
                      다시 시도하기
                    </button>
                  </div>
                </motion.div>
              ) : currentSummary ? (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-slate-200 rounded-3xl shadow-sm overflow-hidden"
                  ref={resultRef}
                >
                  <div className="bg-indigo-600 px-8 py-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <BookOpen className="text-indigo-100 w-6 h-6" />
                      <h3 className="text-xl font-bold text-white tracking-tight">학습 리포트</h3>
                    </div>
                    <button 
                      onClick={() => setCurrentSummary(null)}
                      className="text-indigo-100 text-sm font-medium hover:text-white transition-colors flex items-center gap-1"
                    >
                      <LayoutGrid className="w-4 h-4" />
                      목록으로
                    </button>
                  </div>
                  <div className="p-8 md:p-10">
                    <div className="markdown-body">
                      <ReactMarkdown 
                        remarkPlugins={[remarkMath]} 
                        rehypePlugins={[rehypeKatex]}
                      >
                        {currentSummary}
                      </ReactMarkdown>
                    </div>
                    
                    <div className="mt-12 pt-8 border-t border-slate-100">
                      <div className="flex flex-col md:flex-row gap-6 mb-8">
                        <div className="flex-1 bg-amber-50 rounded-2xl p-5 border border-amber-100">
                          <div className="flex items-center gap-2 text-amber-800 font-bold mb-2">
                            <Lightbulb className="w-4 h-4" />
                            오늘의 공부 팁
                          </div>
                          <p className="text-sm text-amber-700 leading-relaxed">
                            수학은 눈으로 보는 것보다 직접 손으로 풀어보는 것이 가장 중요합니다. 위 개념을 바탕으로 교과서 문제를 3개만 풀어보세요!
                          </p>
                        </div>
                        <div className="flex-1 bg-emerald-50 rounded-2xl p-5 border border-emerald-100">
                          <div className="flex items-center gap-2 text-emerald-800 font-bold mb-2">
                            <CheckCircle2 className="w-4 h-4" />
                            학습 완료 체크
                          </div>
                          <p className="text-sm text-emerald-700 leading-relaxed">
                            개념을 완벽히 이해했다면 친구나 가족에게 이 개념을 1분 동안 설명해 보세요. 설명할 수 있다면 진짜 내 것이 된 것입니다.
                          </p>
                        </div>
                      </div>

                      {/* Recommended Books Section */}
                      {currentPath.cat !== '교과+' && (
                        <div className="bg-slate-50 rounded-3xl p-6 border border-slate-200">
                          <div className="flex items-center gap-2 mb-4">
                            <Book className="w-5 h-5 text-indigo-600" />
                            <h4 className="font-bold text-slate-800">추천 도서 (YES24)</h4>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                            {[
                              { level: '기본', title: '베이직쎈', color: 'bg-blue-600', hover: 'hover:bg-blue-700' },
                              { level: '응용', title: '쎈', color: 'bg-green-600', hover: 'hover:bg-green-700' },
                              { level: '심화', title: '일품', color: 'bg-purple-600', hover: 'hover:bg-purple-700' }
                            ].map((item) => (
                              <a
                                key={item.level}
                                href={getYes24Link(item.title)}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`flex flex-col items-center justify-center gap-1 py-3 px-4 rounded-xl text-white transition-all shadow-sm ${item.color} ${item.hover}`}
                              >
                                <div className="flex items-center gap-1.5">
                                  <span className="font-bold text-sm">{item.level} 단계</span>
                                  <ExternalLink className="w-3 h-3" />
                                </div>
                                <span className="text-xs opacity-90">{item.title}</span>
                              </a>
                            ))}
                          </div>
                          <p className="mt-3 text-[11px] text-slate-400 text-center">
                            * {currentPath.cat} {currentPath.sub} 기준으로 검색됩니다.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          {/* Sidebar */}
          {(!selectedCategory && !currentSummary && !loading) && (
            <aside className="lg:col-span-1 space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-5">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2 text-slate-800 font-bold">
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    추천 학습 개념
                  </div>
                  <button 
                    onClick={generateRecommendations}
                    className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors text-slate-400 hover:text-indigo-600"
                    title="새로고침"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="space-y-2">
                  {recommendations.map((rec, idx) => (
                    <button
                      key={`${rec.name}-${idx}`}
                      onClick={() => handleConceptSelect(rec.name, { cat: rec.categoryTitle, sub: rec.subCategoryTitle })}
                      className="w-full text-left p-3 rounded-xl hover:bg-slate-50 border border-transparent hover:border-slate-100 transition-all group"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-sm font-semibold text-slate-700 group-hover:text-indigo-600 truncate">
                          {rec.name}
                        </div>
                        <DifficultyStars level={rec.difficulty} />
                      </div>
                      <div className="text-[10px] text-slate-400 mt-1 flex flex-col gap-1">
                        <div className="flex items-center gap-1">
                          <LayoutGrid className="w-2 h-2" />
                          {rec.path}
                        </div>
                        <div className="flex items-center gap-1 text-indigo-400 font-medium">
                          <ArrowRight className="w-2 h-2" />
                          학습하기
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="bg-indigo-50 border border-indigo-100 rounded-2xl p-5">
                <h4 className="text-sm font-bold text-indigo-900 mb-2">💡 팁</h4>
                <p className="text-xs text-indigo-700 leading-relaxed">
                  초등학교부터 고등 수학까지 전 범위를 지원합니다. 원하는 단원을 선택해 보세요.
                </p>
              </div>
            </aside>
          )}
        </div>
      </main>

      <footer className="max-w-5xl mx-auto px-4 py-12 border-t border-slate-200 mt-12 text-center">
        <p className="text-sm text-slate-400">
          © 2026 Math Concept Master. Powered by Google Gemini.
        </p>
      </footer>
    </div>
  );
}
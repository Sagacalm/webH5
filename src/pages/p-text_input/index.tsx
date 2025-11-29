

import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface AnalysisData {
  inputText: string;
  mbtiType: string;
  analysisTime: string;
  reportId: string;
}

const TextInputPage: React.FC = () => {
  const [textInputValue, setTextInputValue] = useState<string>('');
  const [isHelpModalVisible, setIsHelpModalVisible] = useState<boolean>(false);
  const [isAnalysisLoading, setIsAnalysisLoading] = useState<boolean>(false);
  const textInputRef = useRef<HTMLTextAreaElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 文本分析';
    return () => { document.title = originalTitle; };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (textInputRef.current) {
        textInputRef.current.focus();
      }
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (textInputValue.length > 0) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [textInputValue]);

  const handleTextInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setTextInputValue(e.target.value);
  };

  const handleStartAnalysis = () => {
    if (textInputValue.length < 100) {
      alert('请至少输入100字的文本内容');
      return;
    }

    setIsAnalysisLoading(true);

    setTimeout(() => {
      const analysisData: AnalysisData = {
        inputText: textInputValue,
        mbtiType: 'INFJ',
        analysisTime: new Date().toLocaleString(),
        reportId: 'report_' + Date.now()
      };

      if (typeof window !== 'undefined') {
        localStorage.setItem('latestAnalysis', JSON.stringify(analysisData));
      }

      navigate(`/report-detail?reportId=${analysisData.reportId}`);
    }, 3000);
  };

  const handlePasteText = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        const text = await navigator.clipboard.readText();
        setTextInputValue(text);
      } else {
        if (textInputRef.current) {
          textInputRef.current.focus();
          document.execCommand('paste');
          setTimeout(() => {
            if (textInputRef.current) {
              setTextInputValue(textInputRef.current.value);
            }
          }, 100);
        }
      }
    } catch (err) {
      console.log('粘贴失败:', err);
      alert('粘贴失败，请手动粘贴');
    }
  };

  const handleClearText = () => {
    if (confirm('确定要清空所有内容吗？')) {
      setTextInputValue('');
    }
  };

  const handleExampleDiary = () => {
    const exampleText = `今天天气很好，我和朋友一起去公园散步。路上看到很多美丽的花朵，心情特别舒畅。最近工作压力有点大，但是和朋友聊天之后感觉轻松了很多。我喜欢这种平静的生活，简单而美好。有时候会思考人生的意义，觉得最重要的是珍惜当下，享受每一个美好的瞬间。`;
    setTextInputValue(exampleText);
  };

  const handleExampleSocial = () => {
    const exampleText = `刚刚看完一部很棒的电影，真的太感动了！故事情节很精彩，演员的演技也很出色。推荐给大家！生活中总是有这样那样的美好，我们要学会发现和珍惜。今天的心情特别好，希望这种好心情能一直持续下去。大家也要保持积极乐观的心态哦！💪`;
    setTextInputValue(exampleText);
  };

  const handleBackClick = () => {
    if (textInputValue.length > 0 && !confirm('确定要离开吗？未保存的内容将会丢失。')) {
      return;
    }
    navigate(-1);
  };

  const handleHelpClick = () => {
    setIsHelpModalVisible(true);
  };

  const handleCloseHelp = () => {
    setIsHelpModalVisible(false);
  };

  const handleHelpModalBackgroundClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      setIsHelpModalVisible(false);
    }
  };

  const handleNavigationClick = (path: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    if (textInputValue.length > 0 && !confirm('确定要离开吗？未保存的内容将会丢失。')) {
      return;
    }
    navigate(path);
  };

  const getCharCountColor = () => {
    const count = textInputValue.length;
    if (count > 4000) return 'text-red-500';
    if (count > 3000) return 'text-orange-500';
    return 'text-gray-400';
  };

  const isAnalysisButtonEnabled = textInputValue.length >= 100;

  return (
    <div className={styles.pageWrapper}>
      {/* 顶部导航栏 */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${styles.glassEffect}`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleBackClick}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-gray-700 hover:bg-white/30 transition-colors"
            >
              <i className="fas fa-arrow-left"></i>
            </button>
            <h1 className="text-xl font-bold text-gray-800">文本分析</h1>
          </div>
          <div>
            <button 
              onClick={handleHelpClick}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-gray-700 hover:bg-white/30 transition-colors"
            >
              <i className="fas fa-question"></i>
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="pt-20 pb-24 px-6">
        {/* 页面头部说明 */}
        <section className="mb-6">
          <div className={`${styles.glassCard} rounded-2xl p-6`}>
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-secondary rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fas fa-edit text-white text-xl"></i>
              </div>
              <div className="flex-1">
                <h2 className="text-lg font-semibold text-gray-800 mb-2">输入你的文本</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  请输入一段文字（如日记、随笔、社交媒体帖子、聊天记录等），我们将通过AI深度分析，为你生成专属的MBTI分析报告。
                </p>
                <div className="mt-3 flex items-center space-x-4 text-xs text-gray-500">
                  <div className="flex items-center space-x-1">
                    <i className="fas fa-info-circle"></i>
                    <span>建议字数：200-2000字</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <i className="fas fa-shield-alt"></i>
                    <span>隐私保护</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 文本输入区 */}
        <section className="mb-6">
          <div className="relative">
            <textarea 
              ref={textInputRef}
              value={textInputValue}
              onChange={handleTextInputChange}
              className={`w-full p-4 min-h-[200px] max-h-[400px] bg-white rounded-2xl border-2 border-gray-200 ${styles.textInputFocus} resize-none text-gray-800 placeholder-gray-400`}
              placeholder="请在此输入或粘贴你的文本内容..."
              maxLength={5000}
            />
            
            {/* 字数统计 */}
            <div className={`absolute bottom-3 right-3 text-xs ${getCharCountColor()}`}>
              <span>{textInputValue.length}</span>/5000
            </div>
            
            {/* 文本提示 */}
            <div className="absolute top-3 left-3 text-xs text-gray-400">
              <i className="fas fa-lightbulb mr-1"></i>
              <span>输入越多，分析越准确</span>
            </div>
          </div>
        </section>

        {/* 功能按钮区 */}
        <section className="space-y-4">
          <button 
            onClick={handleStartAnalysis}
            disabled={!isAnalysisButtonEnabled || isAnalysisLoading}
            className={`w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-2xl hover:shadow-lg transition-all duration-300 ${
              !isAnalysisButtonEnabled || isAnalysisLoading ? 'opacity-50 cursor-not-allowed' : ''
            }`}
          >
            {!isAnalysisLoading ? (
              <span>
                <i className="fas fa-magic mr-2"></i>
                开始分析
              </span>
            ) : (
              <div className={`${styles.loadingSpinner} mx-auto`}></div>
            )}
          </button>
          
          <div className="flex space-x-3">
            <button 
              onClick={handlePasteText}
              className="flex-1 py-3 bg-white/50 text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-white/70 transition-colors"
            >
              <i className="fas fa-paste mr-2"></i>
              粘贴
            </button>
            <button 
              onClick={handleClearText}
              className="flex-1 py-3 bg-white/50 text-gray-700 font-medium rounded-xl border border-gray-200 hover:bg-white/70 transition-colors"
            >
              <i className="fas fa-eraser mr-2"></i>
              清空
            </button>
          </div>
        </section>

        {/* 示例文本区 */}
        <section className="mt-8">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            <i className="fas fa-file-alt mr-2 text-primary"></i>
            示例文本
          </h3>
          <div className="space-y-3">
            <button 
              onClick={handleExampleDiary}
              className="w-full text-left p-4 bg-white/50 rounded-xl border border-gray-200 hover:bg-white/70 transition-colors text-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-700">📓 日记示例</span>
                <i className="fas fa-chevron-right text-gray-400"></i>
              </div>
            </button>
            <button 
              onClick={handleExampleSocial}
              className="w-full text-left p-4 bg-white/50 rounded-xl border border-gray-200 hover:bg-white/70 transition-colors text-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-gray-700">📱 社交媒体示例</span>
                <i className="fas fa-chevron-right text-gray-400"></i>
              </div>
            </button>
          </div>
        </section>
      </main>

      {/* 底部标签栏 */}
      <nav className={`fixed bottom-0 left-0 right-0 z-40 ${styles.glassEffect}`}>
        <div className="flex items-center justify-around py-3">
          <Link 
            to="/home" 
            onClick={(e) => handleNavigationClick('/home', e)}
            className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors"
          >
            <i className="fas fa-home text-xl"></i>
            <span className="text-sm">首页</span>
          </Link>
          <Link 
            to="/text-input" 
            className="flex flex-col items-center space-y-1 text-primary"
          >
            <i className="fas fa-chart-line text-xl"></i>
            <span className="text-sm font-medium">分析</span>
          </Link>
          <Link 
            to="/history" 
            onClick={(e) => handleNavigationClick('/history', e)}
            className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors"
          >
            <i className="fas fa-history text-xl"></i>
            <span className="text-sm">历史</span>
          </Link>
          <Link 
            to="/user-profile" 
            onClick={(e) => handleNavigationClick('/user-profile', e)}
            className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors"
          >
            <i className="fas fa-user text-xl"></i>
            <span className="text-sm">我的</span>
          </Link>
        </div>
      </nav>

      {/* 帮助模态框 */}
      {isHelpModalVisible && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={handleHelpModalBackgroundClick}
        >
          <div className={`${styles.glassCard} rounded-2xl p-6 max-w-sm w-full`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-800">使用帮助</h3>
              <button 
                onClick={handleCloseHelp}
                className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center text-gray-600 hover:bg-white/30 transition-colors"
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-start space-x-3">
                <i className="fas fa-circle text-primary text-xs mt-2"></i>
                <span>输入的文本越长，分析结果越准确</span>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-circle text-primary text-xs mt-2"></i>
                <span>建议输入200-2000字的原创内容</span>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-circle text-primary text-xs mt-2"></i>
                <span>支持日记、随笔、社交媒体等多种文本类型</span>
              </div>
              <div className="flex items-start space-x-3">
                <i className="fas fa-circle text-primary text-xs mt-2"></i>
                <span>你的隐私数据受到严格保护</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TextInputPage;


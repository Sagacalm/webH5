

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import styles from './styles.module.css';

interface ReportDetailProps {}

const ReportDetail: React.FC<ReportDetailProps> = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // 状态管理
  const [activeTab, setActiveTab] = useState<'mbti' | 'personality' | 'social'>('mbti');
  const [showShareModal, setShowShareModal] = useState(false);
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 分析报告';
    return () => { document.title = originalTitle; };
  }, []);

  // 滚动监听
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollToTop(window.pageYOffset > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 获取URL参数
  const reportId = searchParams.get('reportId');
  const fromPage = searchParams.get('from');

  // 返回按钮处理
  const handleBackClick = () => {
    if (fromPage) {
      switch(fromPage) {
        case 'history':
          navigate('/history');
          break;
        case 'input':
          navigate('/text-input');
          break;
        default:
          navigate(-1);
      }
    } else {
      navigate(-1);
    }
  };

  // 标签切换
  const handleTabClick = (tab: 'mbti' | 'personality' | 'social') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 下载报告
  const handleDownloadReport = () => {
    console.log('需要调用第三方接口实现PDF下载功能');
    setIsDownloading(true);
    
    // 模拟下载成功提示
    setTimeout(() => {
      setIsDownloading(false);
    }, 2000);
  };

  // 分享功能
  const handleShareClick = () => {
    setShowShareModal(true);
  };

  const handleCloseShareModal = () => {
    setShowShareModal(false);
  };

  const handleCopyLink = async () => {
    const shareLink = 'https://jungle-mirror.com/report/abc123';
    
    try {
      await navigator.clipboard.writeText(shareLink);
      
      // 显示复制成功状态
      const copyButton = document.querySelector('#copy-link-btn') as HTMLButtonElement;
      if (copyButton) {
        const originalText = copyButton.innerHTML;
        copyButton.innerHTML = '<i class="fas fa-check mr-2"></i>已复制';
        
        setTimeout(() => {
          copyButton.innerHTML = originalText;
          setShowShareModal(false);
        }, 1000);
      }
    } catch (err) {
      console.error('复制失败:', err);
    }
  };

  // 返回顶部
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 双击顶部导航返回顶部
  const handleTopNavDoubleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 模态框背景点击关闭
  const handleModalBackgroundClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      setShowShareModal(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 顶部导航栏 */}
      <header 
        className={`fixed top-0 left-0 right-0 z-50 ${styles.glassEffect}`}
        onDoubleClick={handleTopNavDoubleClick}
      >
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleBackClick}
              className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-gray-700 hover:bg-white/30 transition-colors"
            >
              <i className="fas fa-arrow-left"></i>
            </button>
            <h1 className="text-xl font-bold text-gray-800">分析报告</h1>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="pt-20 pb-24 px-6">
        {/* MBTI类型展示区 */}
        <section className="mb-6">
          <div className={`${styles.mbtiTypeCard} rounded-3xl p-8 text-center`}>
            <div className="text-5xl font-bold text-white mb-2">INFJ</div>
            <div className="text-xl text-white/90 mb-4">提倡者</div>
            <div className="text-sm text-white/70">
              <i className="fas fa-clock mr-2"></i>
              分析时间：2024年12月19日 14:30
            </div>
          </div>
        </section>

        {/* 报告切换区 */}
        <section className="mb-6">
          <div className="flex space-x-4 overflow-x-auto pb-2">
            <button 
              onClick={() => handleTabClick('mbti')}
              className={`px-6 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap ${
                activeTab === 'mbti' ? styles.tabActive : styles.tabInactive
              }`}
              role="tab"
              aria-controls="mbti-content"
            >
              MBTI分析
            </button>
            <button 
              onClick={() => handleTabClick('personality')}
              className={`px-6 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap ${
                activeTab === 'personality' ? styles.tabActive : styles.tabInactive
              }`}
              role="tab"
              aria-controls="personality-content"
            >
              性格描述
            </button>
            <button 
              onClick={() => handleTabClick('social')}
              className={`px-6 py-3 rounded-2xl text-sm font-semibold whitespace-nowrap ${
                activeTab === 'social' ? styles.tabActive : styles.tabInactive
              }`}
              role="tab"
              aria-controls="social-content"
            >
              社交攻略
            </button>
          </div>
        </section>

        {/* 报告内容区域 */}
        <section>
          {/* MBTI分析报告 */}
          {activeTab === 'mbti' && (
            <div className="tab-content">
              <div className={`${styles.glassCard} rounded-2xl p-6 mb-6`}>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">MBTI判断报告</h3>
                
                {/* 八维功能雷达图 */}
                <div className={`${styles.chartContainer} rounded-xl p-4 mb-6`}>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">荣格八维功能分析</h4>
                  <div className="relative h-64 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg flex items-center justify-center">
                    <div className="text-center">
                      <i className="fas fa-chart-radar text-4xl text-primary mb-2"></i>
                      <p className="text-gray-600">八维功能雷达图</p>
                      <p className="text-sm text-gray-500 mt-2">（实际应用中会显示动态雷达图）</p>
                    </div>
                  </div>
                </div>

                {/* 功能排序 */}
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800">功能排序</h4>
                  
                  <div className="bg-gradient-to-r from-primary/10 to-primary/5 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-800">主导功能：Ni (内倾直觉)</span>
                      <span className="text-primary font-bold">95%</span>
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div className="bg-primary h-2 rounded-full" style={{width: '95%'}}></div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-secondary/10 to-secondary/5 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-800">辅助功能：Fe (外倾情感)</span>
                      <span className="text-secondary font-bold">88%</span>
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div className="bg-secondary h-2 rounded-full" style={{width: '88%'}}></div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-tertiary/10 to-tertiary/5 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-800">第三功能：Ti (内倾思考)</span>
                      <span className="text-tertiary font-bold">72%</span>
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div className="bg-tertiary h-2 rounded-full" style={{width: '72%'}}></div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-r from-accent/10 to-accent/5 rounded-xl p-4">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-gray-800">劣势功能：Se (外倾感觉)</span>
                      <span className="text-accent font-bold">55%</span>
                    </div>
                    <div className="mt-2 bg-gray-200 rounded-full h-2">
                      <div className="bg-accent h-2 rounded-full" style={{width: '55%'}}></div>
                    </div>
                  </div>
                </div>

                {/* 判断依据 */}
                <div className="mt-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">判断依据</h4>
                  <div className="space-y-3 text-gray-700">
                    <p>• 文本中频繁出现对未来的思考和深层意义的探索，显示出强烈的内倾直觉(Ni)特质</p>
                    <p>• 多次提到对他人情感的关注和和谐关系的重视，体现出外倾情感(Fe)的主导性</p>
                    <p>• 思维方式偏向抽象和概念化，而非具体事实，符合INFJ的认知模式</p>
                    <p>• 表现出对理想主义和价值观的坚守，是INFJ类型的典型特征</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 性格描述报告 */}
          {activeTab === 'personality' && (
            <div className="tab-content">
              <div className={`${styles.glassCard} rounded-2xl p-6 mb-6`}>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">性格描述</h3>
                
                {/* 核心特质 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">核心特质</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-4 text-center">
                      <i className="fas fa-heart text-primary text-xl mb-2"></i>
                      <p className="font-semibold text-gray-800">理想主义</p>
                      <p className="text-sm text-gray-600 mt-1">追求深层意义</p>
                    </div>
                    <div className="bg-gradient-to-br from-secondary/10 to-tertiary/10 rounded-xl p-4 text-center">
                      <i className="fas fa-users text-secondary text-xl mb-2"></i>
                      <p className="font-semibold text-gray-800">同理心强</p>
                      <p className="text-sm text-gray-600 mt-1">理解他人情感</p>
                    </div>
                    <div className="bg-gradient-to-br from-tertiary/10 to-accent/10 rounded-xl p-4 text-center">
                      <i className="fas fa-lightbulb text-tertiary text-xl mb-2"></i>
                      <p className="font-semibold text-gray-800">洞察力</p>
                      <p className="text-sm text-gray-600 mt-1">预见未来趋势</p>
                    </div>
                    <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-xl p-4 text-center">
                      <i className="fas fa-shield-alt text-accent text-xl mb-2"></i>
                      <p className="font-semibold text-gray-800">忠诚</p>
                      <p className="text-sm text-gray-600 mt-1">坚守价值观</p>
                    </div>
                  </div>
                </div>

                {/* 优势分析 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">你的优势</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <i className="fas fa-check text-primary text-sm"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">深度理解他人</p>
                        <p className="text-sm text-gray-600">能够敏锐捕捉他人的情感需求和动机</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-secondary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <i className="fas fa-check text-secondary text-sm"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">创造性思维</p>
                        <p className="text-sm text-gray-600">擅长将不同概念连接，产生创新想法</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-tertiary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <i className="fas fa-check text-tertiary text-sm"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">坚定的价值观</p>
                        <p className="text-sm text-gray-600">有明确的道德准则和理想追求</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 成长机会 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">成长机会</h4>
                  <div className="space-y-3">
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <i className="fas fa-arrow-up text-accent text-sm"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">平衡理想与现实</p>
                        <p className="text-sm text-gray-600">学会在坚持理想的同时，接受现实的限制</p>
                      </div>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                        <i className="fas fa-arrow-up text-primary text-sm"></i>
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800">设定边界</p>
                        <p className="text-sm text-gray-600">学会在帮助他人的同时保护自己的能量</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 社交攻略报告 */}
          {activeTab === 'social' && (
            <div className="tab-content">
              <div className={`${styles.glassCard} rounded-2xl p-6 mb-6`}>
                <h3 className="text-2xl font-bold text-gray-800 mb-6">社交攻略</h3>
                
                {/* 沟通风格 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">你的沟通风格</h4>
                  <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-4">
                    <div className="flex items-center space-x-3 mb-3">
                      <i className="fas fa-comments text-primary text-xl"></i>
                      <span className="font-semibold text-gray-800">深度连接型</span>
                    </div>
                    <p className="text-gray-700">你倾向于进行有深度、有意义的对话，重视情感共鸣和理解。在交流中，你能够敏锐地捕捉他人的言外之意，并给予真诚的回应。</p>
                  </div>
                </div>

                {/* 社交建议 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">社交建议</h4>
                  
                  <div className="space-y-4">
                    <div className={`${styles.glassCard} rounded-xl p-4`}>
                      <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <i className="fas fa-handshake text-primary mr-2"></i>
                        建立深度关系
                      </h5>
                      <p className="text-gray-700 text-sm">
                        利用你的同理心和洞察力，与他人建立真正有意义的连接。选择质量而非数量，专注于与少数人建立深厚的关系。
                      </p>
                    </div>
                    
                    <div className={`${styles.glassCard} rounded-xl p-4`}>
                      <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <i className="fas fa-balance-scale text-secondary mr-2"></i>
                        平衡给予与接受
                      </h5>
                      <p className="text-gray-700 text-sm">
                        虽然你擅长理解和帮助他人，但也要学会表达自己的需求，在关系中保持平衡，避免过度付出而忽视自身需求。
                      </p>
                    </div>
                    
                    <div className={`${styles.glassCard} rounded-xl p-4`}>
                      <h5 className="font-semibold text-gray-800 mb-2 flex items-center">
                        <i className="fas fa-clock text-tertiary mr-2"></i>
                        给自己充电的时间
                      </h5>
                      <p className="text-gray-700 text-sm">
                        作为内向型人格，社交会消耗你的能量。确保为自己留出独处和反思的时间，以恢复精力。
                      </p>
                    </div>
                  </div>
                </div>

                {/* 与不同类型相处 */}
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">与不同MBTI类型相处</h4>
                  
                  <div className="space-y-3">
                    <div className="bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-3">
                      <span className="font-semibold text-gray-800">与思考型(T)相处：</span>
                      <span className="text-gray-600 text-sm ml-2">提供逻辑依据，尊重他们的分析方式</span>
                    </div>
                    <div className="bg-gradient-to-r from-secondary/5 to-tertiary/5 rounded-xl p-3">
                      <span className="font-semibold text-gray-800">与感觉型(S)相处：</span>
                      <span className="text-gray-600 text-sm ml-2">关注具体细节，分享实际经验</span>
                    </div>
                    <div className="bg-gradient-to-r from-tertiary/5 to-accent/5 rounded-xl p-3">
                      <span className="font-semibold text-gray-800">与外向型(E)相处：</span>
                      <span className="text-gray-600 text-sm ml-2">理解他们的社交需求，适当参与活动</span>
                    </div>
                  </div>
                </div>

                {/* 职场建议 */}
                <div>
                  <h4 className="text-lg font-semibold text-gray-800 mb-4">职场建议</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">适合的角色</h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• 心理咨询师</li>
                        <li>• 教育工作者</li>
                        <li>• 艺术创作</li>
                        <li>• 社会服务</li>
                      </ul>
                    </div>
                    <div className="bg-gradient-to-br from-secondary/10 to-tertiary/10 rounded-xl p-4">
                      <h5 className="font-semibold text-gray-800 mb-2">工作环境</h5>
                      <ul className="text-sm text-gray-700 space-y-1">
                        <li>• 和谐的团队氛围</li>
                        <li>• 有意义的工作目标</li>
                        <li>• 适度的独立空间</li>
                        <li>• 支持性的领导</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      {/* 底部操作栏 */}
      <div className={`fixed bottom-0 left-0 right-0 z-40 ${styles.glassEffect}`}>
        <div className="flex items-center justify-around py-4 px-6">
          <button 
            onClick={handleDownloadReport}
            disabled={isDownloading}
            className="flex-1 py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-2xl mx-2 flex items-center justify-center space-x-2 disabled:opacity-50"
          >
            <i className={`fas ${isDownloading ? 'fa-check' : 'fa-download'}`}></i>
            <span>{isDownloading ? '已下载' : '下载报告'}</span>
          </button>
          <button 
            onClick={handleShareClick}
            className="flex-1 py-3 bg-white text-gray-700 font-semibold rounded-2xl mx-2 flex items-center justify-center space-x-2 border border-gray-200"
          >
            <i className="fas fa-share-alt"></i>
            <span>分享</span>
          </button>
        </div>
      </div>

      {/* 返回顶部按钮 */}
      <button 
        onClick={handleScrollToTop}
        className={`fixed bottom-24 right-6 w-12 h-12 ${styles.scrollToTop} rounded-full flex items-center justify-center text-white transition-opacity duration-300 z-30 ${
          showScrollToTop ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <i className="fas fa-arrow-up"></i>
      </button>

      {/* 分享模态框 */}
      {showShareModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={handleModalBackgroundClick}
        >
          <div className={`${styles.glassCard} rounded-3xl p-8 w-full max-w-sm`}>
            <div className="text-center">
              <h3 className="text-xl font-bold text-gray-800 mb-4">分享报告</h3>
              <div className="mb-6">
                <input 
                  type="text" 
                  value="https://jungle-mirror.com/report/abc123" 
                  readOnly 
                  className="w-full px-4 py-3 bg-gray-100 rounded-xl text-sm text-gray-700"
                />
              </div>
              <div className="flex space-x-3">
                <button 
                  id="copy-link-btn"
                  onClick={handleCopyLink}
                  className="flex-1 py-3 bg-primary text-white font-semibold rounded-xl"
                >
                  <i className="fas fa-copy mr-2"></i>复制链接
                </button>
                <button 
                  onClick={handleCloseShareModal}
                  className="flex-1 py-3 bg-gray-200 text-gray-700 font-semibold rounded-xl"
                >
                  取消
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ReportDetail;


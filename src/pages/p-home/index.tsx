

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

export default function HomePage() {
  const navigate = useNavigate();

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 首页';
    return () => { document.title = originalTitle; };
  }, []);

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleRegisterClick = () => {
    navigate('/register');
  };

  const handleStartAnalysisClick = () => {
    navigate('/text-input');
  };

  const handlePrivacyPolicyClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('跳转到隐私政策页面');
  };

  const handleTermsOfServiceClick = (e: React.MouseEvent) => {
    e.preventDefault();
    console.log('跳转到服务条款页面');
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 顶部导航栏 */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${styles.glassEffect}`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center">
              <i className="fas fa-brain text-white text-sm"></i>
            </div>
            <h1 className="text-xl font-bold text-gray-800">荣格密境</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleLoginClick}
              className="px-4 py-2 text-gray-700 hover:text-primary transition-colors"
            >
              登录
            </button>
            <button 
              onClick={handleRegisterClick}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors"
            >
              注册
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="pt-20 pb-20 px-6">
        {/* 头部横幅区 */}
        <section className={`${styles.glassCard} rounded-3xl p-8 mb-8 animate-float`}>
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              探索你的内心世界
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              基于荣格八维理论，AI深度分析你的性格特质
            </p>
            <button 
              onClick={handleStartAnalysisClick}
              className={`w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-2xl hover:shadow-lg transition-all duration-300 animate-glow`}
            >
              <i className="fas fa-magic mr-2"></i>
              开始分析
            </button>
          </div>
        </section>

        {/* 特性介绍区 */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">
            核心特性
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className={`${styles.glassCard} ${styles.featureCard} rounded-2xl p-6`}>
              <div className={`${styles.featureIcon} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <i className="fas fa-robot text-primary text-xl"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">AI智能分析</h4>
              <p className="text-gray-600">基于荣格八维理论，深度解析你的性格密码</p>
            </div>
            
            <div className={`${styles.glassCard} ${styles.featureCard} rounded-2xl p-6`}>
              <div className={`${styles.featureIcon} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <i className="fas fa-user-friends text-secondary text-xl"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">社交攻略</h4>
              <p className="text-gray-600">为你的MBTI类型定制专属社交建议</p>
            </div>
            
            <div className={`${styles.glassCard} ${styles.featureCard} rounded-2xl p-6`}>
              <div className={`${styles.featureIcon} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <i className="fas fa-file-alt text-tertiary text-xl"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">详细报告</h4>
              <p className="text-gray-600">生成三份专业报告，全面了解自己</p>
            </div>
            
            <div className={`${styles.glassCard} ${styles.featureCard} rounded-2xl p-6`}>
              <div className={`${styles.featureIcon} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                <i className="fas fa-shield-alt text-accent text-xl"></i>
              </div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">隐私保护</h4>
              <p className="text-gray-600">你的数据安全，我们严格保护</p>
            </div>
          </div>
        </section>

        {/* AI分析流程区 */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">
            分析流程
          </h3>
          <div className="space-y-6">
            <div className={`${styles.glassCard} rounded-2xl p-6 flex items-center space-x-4`}>
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center text-white font-bold">
                1
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-1">输入文本</h4>
                <p className="text-gray-600">粘贴或输入你的日记、随笔、社交媒体内容</p>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className={`${styles.stepLine} w-0.5 h-8`}></div>
            </div>
            
            <div className={`${styles.glassCard} rounded-2xl p-6 flex items-center space-x-4`}>
              <div className="w-12 h-12 bg-secondary rounded-full flex items-center justify-center text-white font-bold">
                2
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-1">AI分析</h4>
                <p className="text-gray-600">智能分析文本内容，判断你的MBTI类型</p>
              </div>
            </div>
            
            <div className="flex justify-center">
              <div className={`${styles.stepLine} w-0.5 h-8`}></div>
            </div>
            
            <div className={`${styles.glassCard} rounded-2xl p-6 flex items-center space-x-4`}>
              <div className="w-12 h-12 bg-tertiary rounded-full flex items-center justify-center text-white font-bold">
                3
              </div>
              <div className="flex-1">
                <h4 className="text-lg font-semibold text-gray-800 mb-1">查看报告</h4>
                <p className="text-gray-600">获取详细的MBTI分析、性格描述和社交攻略</p>
              </div>
            </div>
          </div>
        </section>

        {/* 用户评价区 */}
        <section className="mb-8">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-6">
            用户评价
          </h3>
          <div className="relative">
            <div className={`${styles.glassCard} rounded-2xl p-6`}>
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-secondary rounded-full flex items-center justify-center">
                  <i className="fas fa-user text-white"></i>
                </div>
                <div>
                  <h4 className="text-gray-800 font-semibold">小雨</h4>
                  <div className="flex text-accent">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                  </div>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "分析结果太准了！不仅准确判断了我的INFJ类型，社交攻略也给了我很多实用的建议。"
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* 底部标签栏 */}
      <nav className={`fixed bottom-0 left-0 right-0 z-40 ${styles.glassEffect}`}>
        <div className="flex items-center justify-around py-3">
          <Link to="/home" className="flex flex-col items-center space-y-1 text-primary">
            <i className="fas fa-home text-xl"></i>
            <span className="text-sm font-medium">首页</span>
          </Link>
          <Link to="/text-input" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-chart-line text-xl"></i>
            <span className="text-sm">分析</span>
          </Link>
          <Link to="/history" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-history text-xl"></i>
            <span className="text-sm">历史</span>
          </Link>
          <Link to="/user-profile" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-user text-xl"></i>
            <span className="text-sm">我的</span>
          </Link>
        </div>
      </nav>

      {/* 底部版权信息 */}
      <footer className="pt-8 pb-4 px-6">
        <div className="text-center text-gray-500 text-sm">
          <p>&copy; 2024 荣格密境. 保留所有权利.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a 
              href="#" 
              onClick={handlePrivacyPolicyClick}
              className="hover:text-primary transition-colors"
            >
              隐私政策
            </a>
            <a 
              href="#" 
              onClick={handleTermsOfServiceClick}
              className="hover:text-primary transition-colors"
            >
              服务条款
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}


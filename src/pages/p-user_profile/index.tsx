

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

const UserProfilePage: React.FC = () => {
  const navigate = useNavigate();
  const [isAvatarModalVisible, setIsAvatarModalVisible] = useState(false);
  const [isEditingNickname, setIsEditingNickname] = useState(false);
  const [nicknameValue, setNicknameValue] = useState('小雨');
  const [toastMessage, setToastMessage] = useState('');
  const [showToast, setShowToast] = useState(false);

  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 个人资料';
    return () => { document.title = originalTitle; };
  }, []);

  const handleBackClick = () => {
    navigate(-1);
  };

  const showToastMessage = (message: string) => {
    setToastMessage(message);
    setShowToast(true);
    setTimeout(() => {
      setShowToast(false);
    }, 2000);
  };

  const handleAvatarClick = () => {
    setIsAvatarModalVisible(true);
  };

  const handleCameraClick = () => {
    console.log('需要调用第三方接口实现相机拍照功能');
    showToastMessage('拍照功能需要在原生应用中实现');
    setIsAvatarModalVisible(false);
  };

  const handleGalleryClick = () => {
    console.log('需要调用第三方接口实现相册选择功能');
    showToastMessage('相册选择功能需要在原生应用中实现');
    setIsAvatarModalVisible(false);
  };

  const handleAvatarModalClose = () => {
    setIsAvatarModalVisible(false);
  };

  const handleEditNicknameClick = () => {
    if (isEditingNickname) {
      const newNickname = nicknameValue.trim();
      if (newNickname && newNickname !== nicknameValue) {
        setNicknameValue(newNickname);
        showToastMessage('昵称修改成功');
      }
      setIsEditingNickname(false);
    } else {
      setIsEditingNickname(true);
    }
  };

  const handleNicknameBlur = () => {
    const newNickname = nicknameValue.trim();
    if (newNickname && newNickname !== nicknameValue) {
      setNicknameValue(newNickname);
      showToastMessage('昵称修改成功');
    }
    setIsEditingNickname(false);
  };

  const handlePasswordClick = () => {
    console.log('跳转到修改密码页面');
    showToastMessage('修改密码功能将在后续版本中实现');
  };

  const handleAboutClick = () => {
    console.log('跳转到关于我们页面');
    showToastMessage('关于我们页面将在后续版本中实现');
  };

  const handleLogoutClick = () => {
    if (confirm('确定要退出登录吗？')) {
      showToastMessage('退出登录成功');
      setTimeout(() => {
        navigate('/login');
      }, 1000);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 顶部导航栏 */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${styles.glassEffect}`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleBackClick}
              className="w-8 h-8 flex items-center justify-center text-gray-700 hover:text-primary transition-colors"
            >
              <i className="fas fa-arrow-left text-lg"></i>
            </button>
            <h1 className="text-xl font-bold text-gray-800">个人资料</h1>
          </div>
        </div>
      </header>

      {/* 主内容区域 */}
      <main className="pt-20 pb-20 px-6">
        {/* 头像区域 */}
        <section className="text-center mb-8">
          <div 
            className={`${styles.avatarContainer} relative inline-block cursor-pointer`}
            onClick={handleAvatarClick}
          >
            <img 
              src="https://s.coze.cn/image/1soyJIefSDI/" 
              alt="用户头像" 
              data-category="人物" 
              className="w-24 h-24 rounded-full object-cover border-4 border-white shadow-lg"
            />
            <div className={`${styles.avatarUploadOverlay} absolute inset-0 rounded-full flex items-center justify-center`}>
              <i className="fas fa-camera text-white text-xl"></i>
            </div>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mt-4">{nicknameValue}</h2>
          <p className="text-gray-600 mt-1">点击头像更换照片</p>
        </section>

        {/* 个人信息表单 */}
        <section className="space-y-6">
          {/* 昵称设置 */}
          <div className={`${styles.profileItem} ${styles.glassCard} rounded-2xl p-6`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <label htmlFor="nickname-input" className="block text-sm font-medium text-gray-600 mb-2">昵称</label>
                <input 
                  type="text" 
                  id="nickname-input" 
                  value={nicknameValue}
                  onChange={(e) => setNicknameValue(e.target.value)}
                  onBlur={handleNicknameBlur}
                  readOnly={!isEditingNickname}
                  className={`w-full px-4 py-3 border border-gray-200 rounded-xl ${styles.inputFocus} bg-white/50 text-gray-800`}
                />
              </div>
              <button 
                onClick={handleEditNicknameClick}
                className="ml-4 p-2 text-primary hover:text-secondary transition-colors"
              >
                <i className={`fas ${isEditingNickname ? 'fa-check' : 'fa-edit'} text-lg`}></i>
              </button>
            </div>
          </div>

          {/* 邮箱信息 */}
          <div className={`${styles.profileItem} ${styles.glassCard} rounded-2xl p-6`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-600 mb-2">邮箱</label>
                <p className="text-gray-800">xiaoyu@example.com</p>
              </div>
              <i className="fas fa-lock text-gray-400"></i>
            </div>
          </div>

          {/* 手机号信息 */}
          <div className={`${styles.profileItem} ${styles.glassCard} rounded-2xl p-6`}>
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <label className="block text-sm font-medium text-gray-600 mb-2">手机号</label>
                <p className="text-gray-800">138****8888</p>
              </div>
              <i className="fas fa-lock text-gray-400"></i>
            </div>
          </div>

          {/* 密码修改 */}
          <div 
            className={`${styles.profileItem} ${styles.glassCard} rounded-2xl p-6 cursor-pointer`}
            onClick={handlePasswordClick}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-accent to-yellow-500 rounded-xl flex items-center justify-center">
                  <i className="fas fa-key text-white"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">修改密码</h4>
                  <p className="text-sm text-gray-600">定期更换密码，保护账户安全</p>
                </div>
              </div>
              <i className="fas fa-chevron-right text-gray-400"></i>
            </div>
          </div>

          {/* 关于我们 */}
          <div 
            className={`${styles.profileItem} ${styles.glassCard} rounded-2xl p-6 cursor-pointer`}
            onClick={handleAboutClick}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-10 h-10 bg-gradient-to-br from-tertiary to-cyan-500 rounded-xl flex items-center justify-center">
                  <i className="fas fa-info-circle text-white"></i>
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-800">关于我们</h4>
                  <p className="text-sm text-gray-600">版本信息、隐私政策、服务条款</p>
                </div>
              </div>
              <i className="fas fa-chevron-right text-gray-400"></i>
            </div>
          </div>
        </section>

        {/* 退出登录按钮 */}
        <section className="mt-8">
          <button 
            onClick={handleLogoutClick}
            className="w-full py-4 bg-gradient-to-r from-red-500 to-red-600 text-white font-semibold rounded-2xl hover:shadow-lg transition-all duration-300"
          >
            <i className="fas fa-sign-out-alt mr-2"></i>
            退出登录
          </button>
        </section>
      </main>

      {/* 底部标签栏 */}
      <nav className={`fixed bottom-0 left-0 right-0 z-40 ${styles.glassEffect}`}>
        <div className="flex items-center justify-around py-3">
          <Link to="/home" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-home text-xl"></i>
            <span className="text-sm">首页</span>
          </Link>
          <Link to="/text-input" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-chart-line text-xl"></i>
            <span className="text-sm">分析</span>
          </Link>
          <Link to="/history" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-history text-xl"></i>
            <span className="text-sm">历史</span>
          </Link>
          <Link to="/user-profile" className="flex flex-col items-center space-y-1 text-primary">
            <i className="fas fa-user text-xl"></i>
            <span className="text-sm font-medium">我的</span>
          </Link>
        </div>
      </nav>

      {/* Toast 提示 */}
      <div className={`${styles.toast} ${showToast ? styles.show : ''}`}>
        {toastMessage}
      </div>

      {/* 头像上传模态框 */}
      {isAvatarModalVisible && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
          onClick={handleAvatarModalClose}
        >
          <div className="flex items-center justify-center min-h-screen p-6">
            <div 
              className={`${styles.glassCard} rounded-2xl p-6 w-full max-w-sm`}
              onClick={(e) => e.stopPropagation()}
            >
              <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center">更换头像</h3>
              <div className="space-y-3">
                <button 
                  onClick={handleCameraClick}
                  className="w-full py-3 flex items-center justify-center space-x-3 bg-primary text-white rounded-xl hover:bg-secondary transition-colors"
                >
                  <i className="fas fa-camera"></i>
                  <span>拍照</span>
                </button>
                <button 
                  onClick={handleGalleryClick}
                  className="w-full py-3 flex items-center justify-center space-x-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  <i className="fas fa-image"></i>
                  <span>从相册选择</span>
                </button>
                <button 
                  onClick={handleAvatarModalClose}
                  className="w-full py-3 text-gray-500 hover:text-gray-700 transition-colors"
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

export default UserProfilePage;


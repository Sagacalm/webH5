

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface FormData {
  emailPhone: string;
  password: string;
  rememberMe: boolean;
}

interface FormErrors {
  emailPhone: string;
  password: string;
}

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 表单数据状态
  const [formData, setFormData] = useState<FormData>({
    emailPhone: '',
    password: '',
    rememberMe: false
  });

  // 表单错误状态
  const [formErrors, setFormErrors] = useState<FormErrors>({
    emailPhone: '',
    password: ''
  });

  // UI状态
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'error' | 'success'>('error');

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 登录';
    return () => { document.title = originalTitle; };
  }, []);

  // 从本地存储加载登录状态
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const rememberMe = localStorage.getItem('rememberMe') === 'true';
      const rememberedUser = localStorage.getItem('rememberedUser');
      
      if (rememberMe && rememberedUser) {
        setFormData(prev => ({
          ...prev,
          emailPhone: rememberedUser,
          rememberMe: true
        }));
      }
    }
  }, []);

  // 显示消息的函数
  const showMessage = (messageText: string, type: 'error' | 'success' = 'error') => {
    setMessage(messageText);
    setMessageType(type);
    
    // 3秒后自动隐藏消息
    setTimeout(() => {
      setMessage('');
    }, 3000);
  };

  // 验证邮箱格式
  const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // 验证手机号格式
  const validatePhone = (phone: string): boolean => {
    const phoneRegex = /^1[3-9]\d{9}$/;
    return phoneRegex.test(phone);
  };

  // 表单验证
  const validateForm = (): boolean => {
    let isValid = true;
    const newErrors: FormErrors = { emailPhone: '', password: '' };

    // 验证邮箱/手机号
    const emailPhoneValue = formData.emailPhone.trim();
    if (!emailPhoneValue) {
      newErrors.emailPhone = '请输入邮箱或手机号';
      isValid = false;
    } else if (!validateEmail(emailPhoneValue) && !validatePhone(emailPhoneValue)) {
      newErrors.emailPhone = '请输入正确的邮箱或手机号格式';
      isValid = false;
    }

    // 验证密码
    const passwordValue = formData.password.trim();
    if (!passwordValue) {
      newErrors.password = '请输入密码';
      isValid = false;
    } else if (passwordValue.length < 6) {
      newErrors.password = '密码长度至少6位';
      isValid = false;
    }

    setFormErrors(newErrors);
    return isValid;
  };

  // 保存登录状态到本地存储
  const saveLoginState = (emailPhone: string, remember: boolean = false) => {
    if (typeof window !== 'undefined') {
      if (remember) {
        localStorage.setItem('rememberedUser', emailPhone);
        localStorage.setItem('rememberMe', 'true');
      } else {
        localStorage.removeItem('rememberedUser');
        localStorage.removeItem('rememberMe');
      }
    }
  };

  // 处理输入框变化
  const handleInputChange = (field: keyof FormData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));

    // 清除对应字段的错误信息
    if (field === 'emailPhone' || field === 'password') {
      setFormErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  // 切换密码可见性
  const togglePasswordVisibility = () => {
    setIsPasswordVisible(!isPasswordVisible);
  };

  // 处理表单提交
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    // 显示加载状态
    setIsLoading(true);

    // 模拟登录请求
    setTimeout(() => {
      const emailPhoneValue = formData.emailPhone.trim();
      const remember = formData.rememberMe;
      
      // 保存登录状态
      saveLoginState(emailPhoneValue, remember);
      
      // 显示成功消息
      showMessage('登录成功！正在跳转...', 'success');
      
      // 跳转到文本输入页
      setTimeout(() => {
        navigate('/text-input');
      }, 1500);
      
    }, 2000);
  };

  // 处理忘记密码
  const handleForgotPassword = () => {
    showMessage('忘记密码功能正在开发中，请联系客服', 'error');
  };

  // 处理输入框聚焦
  const handleInputFocus = (e: React.FocusEvent<HTMLInputElement>) => {
    const parentElement = e.target.parentElement;
    if (parentElement) {
      parentElement.classList.add(styles.inputParentFocus);
    }
  };

  // 处理输入框失焦
  const handleInputBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const parentElement = e.target.parentElement;
    if (parentElement) {
      parentElement.classList.remove(styles.inputParentFocus);
    }
  };

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      if (e.target.id === 'email-phone') {
        const passwordInput = document.getElementById('password') as HTMLInputElement;
        if (passwordInput) {
          passwordInput.focus();
        }
      } else if (e.target.id === 'password') {
        handleSubmit(e as any);
      }
    }
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 主内容区域 */}
      <main className="min-h-screen flex flex-col justify-center px-6 py-8">
        {/* Logo区域 */}
        <div className="text-center mb-12 animate-float">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-secondary rounded-3xl flex items-center justify-center mx-auto mb-4">
            <i className="fas fa-brain text-white text-3xl"></i>
          </div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">荣格密境</h1>
          <p className="text-gray-600">探索你的内心世界</p>
        </div>

        {/* 登录表单区域 */}
        <div className="max-w-md mx-auto">
          <div className={`${styles.glassCard} rounded-3xl p-8 mb-6`}>
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">欢迎回来</h2>
            
            {/* 消息提示区域 */}
            {message && (
              <div className="mb-4">
                <div className={`${messageType === 'success' ? styles.successMessage : styles.errorMessage} text-center`}>
                  {message}
                </div>
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 邮箱/手机号输入框 */}
              <div className="space-y-2">
                <label htmlFor="email-phone" className="block text-sm font-medium text-gray-700">
                  邮箱/手机号
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    id="email-phone" 
                    name="email-phone" 
                    value={formData.emailPhone}
                    onChange={(e) => handleInputChange('emailPhone', e.target.value)}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    onKeyDown={handleKeyDown}
                    className={`w-full px-4 py-3 pl-12 border border-gray-300 rounded-xl ${styles.formInputFocus} transition-all duration-300`}
                    placeholder="请输入邮箱或手机号"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-envelope text-gray-400"></i>
                  </div>
                </div>
                {formErrors.emailPhone && (
                  <div className={styles.errorMessage}>{formErrors.emailPhone}</div>
                )}
              </div>

              {/* 密码输入框 */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  密码
                </label>
                <div className="relative">
                  <input 
                    type={isPasswordVisible ? 'text' : 'password'}
                    id="password" 
                    name="password" 
                    value={formData.password}
                    onChange={(e) => handleInputChange('password', e.target.value)}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    onKeyDown={handleKeyDown}
                    className={`w-full px-4 py-3 pl-12 pr-12 border border-gray-300 rounded-xl ${styles.formInputFocus} transition-all duration-300`}
                    placeholder="请输入密码"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <i className="fas fa-lock text-gray-400"></i>
                  </div>
                  <button 
                    type="button" 
                    onClick={togglePasswordVisibility}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                  >
                    <i className={`fas ${isPasswordVisible ? 'fa-eye-slash' : 'fa-eye'}`}></i>
                  </button>
                </div>
                {formErrors.password && (
                  <div className={styles.errorMessage}>{formErrors.password}</div>
                )}
              </div>

              {/* 记住我和找回密码 */}
              <div className="flex items-center justify-between">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={formData.rememberMe}
                    onChange={(e) => handleInputChange('rememberMe', e.target.checked)}
                    className="w-4 h-4 text-primary border-gray-300 rounded focus:ring-primary"
                  />
                  <span className="text-sm text-gray-600">记住我</span>
                </label>
                <button 
                  type="button" 
                  onClick={handleForgotPassword}
                  className="text-sm text-primary hover:text-secondary transition-colors"
                >
                  忘记密码？
                </button>
              </div>

              {/* 登录按钮 */}
              <button 
                type="submit" 
                disabled={isLoading}
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300 animate-glow"
              >
                <span>{isLoading ? '登录中...' : '登录'}</span>
                {isLoading && (
                  <i className="fas fa-spinner fa-spin ml-2"></i>
                )}
              </button>
            </form>

            {/* 注册链接 */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                还没有账号？
                <Link 
                  to="/register"
                  className="text-primary font-semibold hover:text-secondary transition-colors ml-1"
                >
                  立即注册
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* 底部版权信息 */}
        <footer className="text-center text-gray-500 text-sm mt-8">
          <p>&copy; 2024 荣格密境. 保留所有权利.</p>
          <div className="flex justify-center space-x-4 mt-2">
            <a href="#" className="hover:text-primary transition-colors">隐私政策</a>
            <a href="#" className="hover:text-primary transition-colors">服务条款</a>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default LoginPage;


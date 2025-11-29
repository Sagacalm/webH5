

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';

interface FormData {
  emailPhone: string;
  password: string;
  confirmPassword: string;
}

interface FormErrors {
  emailPhone: string;
  password: string;
  confirmPassword: string;
}

interface PasswordStrength {
  strength: number;
  label: string;
}

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 表单数据状态
  const [formData, setFormData] = useState<FormData>({
    emailPhone: '',
    password: '',
    confirmPassword: ''
  });

  // 表单错误状态
  const [formErrors, setFormErrors] = useState<FormErrors>({
    emailPhone: '',
    password: '',
    confirmPassword: ''
  });

  // UI状态
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [showErrorMessage, setShowErrorMessage] = useState(false);
  const [errorText, setErrorText] = useState('');
  const [passwordStrength, setPasswordStrength] = useState<PasswordStrength>({ strength: 0, label: '' });
  const [showPasswordStrength, setShowPasswordStrength] = useState(false);

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 注册';
    return () => { document.title = originalTitle; };
  }, []);

  // 邮箱/手机号输入处理
  const handleEmailPhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setFormData(prev => ({ ...prev, emailPhone: value }));
    validateEmailPhone(value);
  };

  // 密码输入处理
  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const password = e.target.value;
    setFormData(prev => ({ ...prev, password }));
    
    if (password.length > 0) {
      setShowPasswordStrength(true);
      updatePasswordStrength(password);
    } else {
      setShowPasswordStrength(false);
    }
    
    validatePassword(password);
    validateConfirmPassword(password, formData.confirmPassword);
  };

  // 确认密码输入处理
  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const confirmPassword = e.target.value;
    setFormData(prev => ({ ...prev, confirmPassword }));
    validateConfirmPassword(formData.password, confirmPassword);
  };

  // 密码强度更新
  const updatePasswordStrength = (password: string) => {
    let strength = 0;
    let strengthLabel = '';
    
    // 检查密码长度
    if (password.length >= 8) strength++;
    
    // 检查是否包含字母
    if (/[a-zA-Z]/.test(password)) strength++;
    
    // 检查是否包含数字
    if (/\d/.test(password)) strength++;
    
    // 检查是否包含特殊字符
    if (/[!@#$%^&*(),.?":{}|<>]/.test(password)) strength++;
    
    // 更新强度文本
    if (strength <= 1) {
      strengthLabel = '弱';
    } else if (strength <= 2) {
      strengthLabel = '中等';
    } else {
      strengthLabel = '强';
    }
    
    setPasswordStrength({ strength, label: strengthLabel });
  };

  // 邮箱/手机号验证
  const validateEmailPhone = (value: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^1[3-9]\d{9}$/;
    const trimmedValue = value.trim();
    
    if (!trimmedValue) {
      setFormErrors(prev => ({ ...prev, emailPhone: '请输入邮箱或手机号' }));
      return false;
    } else if (!emailRegex.test(trimmedValue) && !phoneRegex.test(trimmedValue)) {
      setFormErrors(prev => ({ ...prev, emailPhone: '请输入有效的邮箱或手机号' }));
      return false;
    } else {
      setFormErrors(prev => ({ ...prev, emailPhone: '' }));
      return true;
    }
  };

  // 密码验证
  const validatePassword = (password: string): boolean => {
    if (!password) {
      setFormErrors(prev => ({ ...prev, password: '请输入密码' }));
      return false;
    } else if (password.length < 8) {
      setFormErrors(prev => ({ ...prev, password: '密码至少需要8位字符' }));
      return false;
    } else {
      setFormErrors(prev => ({ ...prev, password: '' }));
      return true;
    }
  };

  // 确认密码验证
  const validateConfirmPassword = (password: string, confirmPassword: string): boolean => {
    if (!confirmPassword) {
      setFormErrors(prev => ({ ...prev, confirmPassword: '请确认密码' }));
      return false;
    } else if (password !== confirmPassword) {
      setFormErrors(prev => ({ ...prev, confirmPassword: '两次输入的密码不一致' }));
      return false;
    } else {
      setFormErrors(prev => ({ ...prev, confirmPassword: '' }));
      return true;
    }
  };

  // 表单整体验证
  const validateForm = (): boolean => {
    const isEmailPhoneValid = validateEmailPhone(formData.emailPhone);
    const isPasswordValid = validatePassword(formData.password);
    const isConfirmPasswordValid = validateConfirmPassword(formData.password, formData.confirmPassword);
    
    return isEmailPhoneValid && isPasswordValid && isConfirmPasswordValid;
  };

  // 检查表单有效性
  const isFormValid = (): boolean => {
    return !formErrors.emailPhone && !formErrors.password && !formErrors.confirmPassword &&
           formData.emailPhone.trim() && formData.password && formData.confirmPassword;
  };

  // 密码显示切换
  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const toggleConfirmPasswordVisibility = () => {
    setShowConfirmPassword(!showConfirmPassword);
  };

  // 表单提交处理
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }
    
    setIsSubmitting(true);
    hideAllMessages();
    
    try {
      // 模拟注册请求
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // 显示成功消息
      setShowSuccessMessage(true);
      
      // 2秒后跳转到文本输入页
      setTimeout(() => {
        navigate('/text-input');
      }, 2000);
      
    } catch (error) {
      displayErrorMessage('注册失败，请稍后重试');
    } finally {
      setIsSubmitting(false);
    }
  };

  // 显示错误消息
  const displayErrorMessage = (message: string) => {
    hideAllMessages();
    setErrorText(message);
    setShowErrorMessage(true);
  };

  // 隐藏所有消息
  const hideAllMessages = () => {
    setShowSuccessMessage(false);
    setShowErrorMessage(false);
  };

  // 获取邮箱/手机号图标
  const getEmailPhoneIcon = () => {
    const value = formData.emailPhone;
    if (value.includes('@')) {
      return 'fas fa-envelope';
    } else if (/^\d/.test(value)) {
      return 'fas fa-phone';
    } else {
      return 'fas fa-envelope';
    }
  };

  // 获取密码强度条样式
  const getStrengthBarClass = (index: number) => {
    const baseClass = 'flex-1 h-1 rounded-full transition-all duration-300';
    if (index === 0 && passwordStrength.strength >= 1) {
      return `${baseClass} ${styles.passwordStrengthWeak}`;
    } else if (index === 1 && passwordStrength.strength >= 2) {
      return `${baseClass} ${styles.passwordStrengthMedium}`;
    } else if (index === 2 && passwordStrength.strength >= 3) {
      return `${baseClass} ${styles.passwordStrengthStrong}`;
    }
    return `${baseClass} bg-gray-200`;
  };

  return (
    <div className={styles.pageWrapper}>
      <main className="min-h-screen flex flex-col justify-center px-6 py-8">
        {/* Logo区域 */}
        <div className="text-center mb-12">
          <div className="w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-2xl flex items-center justify-center mx-auto mb-4 animate-float">
            <i className="fas fa-brain text-white text-2xl"></i>
          </div>
          <h1 className="text-3xl font-bold text-gray-800 mb-2">荣格密境</h1>
          <p className="text-gray-600">探索你的内心世界</p>
        </div>

        {/* 注册表单 */}
        <div className="max-w-sm mx-auto w-full">
          <div className={`${styles.glassCard} rounded-3xl p-8`}>
            <h2 className="text-2xl font-bold text-gray-800 text-center mb-6">
              创建账号
            </h2>
            
            {/* 提示信息 */}
            <div className="mb-6">
              {showSuccessMessage && (
                <div className={`${styles.successMessage} text-center`}>
                  <i className="fas fa-check-circle mr-2"></i>
                  注册成功，正在跳转...
                </div>
              )}
              {showErrorMessage && (
                <div className={`${styles.errorMessage} text-center`}>
                  <i className="fas fa-exclamation-circle mr-2"></i>
                  <span>{errorText}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 邮箱/手机号输入 */}
              <div className="space-y-2">
                <label htmlFor="email-phone" className="block text-sm font-medium text-gray-700">
                  邮箱或手机号 *
                </label>
                <div className="relative">
                  <input 
                    type="text" 
                    id="email-phone" 
                    name="email-phone" 
                    value={formData.emailPhone}
                    onChange={handleEmailPhoneChange}
                    className={`w-full px-4 py-3 border border-gray-300 rounded-xl ${styles.formInputFocus} transition-all duration-300`}
                    placeholder="请输入邮箱或手机号"
                    required
                  />
                  <i className={`${getEmailPhoneIcon()} absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400`}></i>
                </div>
                {formErrors.emailPhone && (
                  <div className={styles.errorMessage}>{formErrors.emailPhone}</div>
                )}
              </div>

              {/* 密码输入 */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">
                  密码 *
                </label>
                <div className="relative">
                  <input 
                    type={showPassword ? 'text' : 'password'}
                    id="password" 
                    name="password" 
                    value={formData.password}
                    onChange={handlePasswordChange}
                    className={`w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl ${styles.formInputFocus} transition-all duration-300`}
                    placeholder="请输入密码（至少8位）"
                    required
                    minLength={8}
                  />
                  <button 
                    type="button" 
                    onClick={togglePasswordVisibility}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <i className={showPassword ? 'fas fa-eye-slash' : 'fas fa-eye'}></i>
                  </button>
                </div>
                
                {/* 密码强度指示器 */}
                {showPasswordStrength && (
                  <div>
                    <div className="flex space-x-1 mb-2">
                      <div className={getStrengthBarClass(0)}></div>
                      <div className={getStrengthBarClass(1)}></div>
                      <div className={getStrengthBarClass(2)}></div>
                    </div>
                    <span className="text-xs text-gray-500">{`密码强度：${passwordStrength.label}`}</span>
                  </div>
                )}
                
                {formErrors.password && (
                  <div className={styles.errorMessage}>{formErrors.password}</div>
                )}
              </div>

              {/* 确认密码输入 */}
              <div className="space-y-2">
                <label htmlFor="confirm-password" className="block text-sm font-medium text-gray-700">
                  确认密码 *
                </label>
                <div className="relative">
                  <input 
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirm-password" 
                    name="confirm-password" 
                    value={formData.confirmPassword}
                    onChange={handleConfirmPasswordChange}
                    className={`w-full px-4 py-3 pr-12 border border-gray-300 rounded-xl ${styles.formInputFocus} transition-all duration-300`}
                    placeholder="请再次输入密码"
                    required
                  />
                  <button 
                    type="button" 
                    onClick={toggleConfirmPasswordVisibility}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    <i className={showConfirmPassword ? 'fas fa-eye-slash' : 'fas fa-eye'}></i>
                  </button>
                </div>
                {formErrors.confirmPassword && (
                  <div className={styles.errorMessage}>{formErrors.confirmPassword}</div>
                )}
              </div>

              {/* 注册按钮 */}
              <button 
                type="submit" 
                disabled={!isFormValid() || isSubmitting}
                className="w-full py-4 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-2xl hover:shadow-lg transition-all duration-300 animate-glow disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <i className="fas fa-spinner fa-spin mr-2"></i>
                    注册中...
                  </>
                ) : (
                  <>
                    <i className="fas fa-user-plus mr-2"></i>
                    注册
                  </>
                )}
              </button>
            </form>

            {/* 登录链接 */}
            <div className="mt-6 text-center">
              <p className="text-gray-600">
                已有账号？
                <Link to="/login" className="text-primary font-medium hover:text-secondary transition-colors ml-1">
                  立即登录
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* 底部版权信息 */}
        <footer className="mt-12 text-center">
          <div className="text-center text-gray-500 text-sm">
            <p>&copy; 2024 荣格密境. 保留所有权利.</p>
            <div className="flex justify-center space-x-4 mt-2">
              <button className="hover:text-primary transition-colors" onClick={() => console.log('跳转到隐私政策页面')}>
                隐私政策
              </button>
              <button className="hover:text-primary transition-colors" onClick={() => console.log('跳转到服务条款页面')}>
                服务条款
              </button>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default RegisterPage;


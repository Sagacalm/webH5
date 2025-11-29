

import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styles from './styles.module.css';
import { HistoryRecord, TimeFilter, MbtiFilter } from './types';

const HistoryPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 状态管理
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [searchKeyword, setSearchKeyword] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [mbtiFilter, setMbtiFilter] = useState<MbtiFilter>('all');
  const [selectedRecords, setSelectedRecords] = useState<string[]>([]);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [currentDeleteRecordId, setCurrentDeleteRecordId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set());

  // 历史记录数据
  const [historyRecords, setHistoryRecords] = useState<HistoryRecord[]>([
    {
      id: 'record-001',
      mbti: 'INFJ',
      timestamp: '2024-01-15 14:30',
      content: '今天心情不错，和朋友们一起去公园散步。春天的花开得真美，让人感到生活充满希望。最近在思考人生的意义，觉得每个人都应该找到自己真正热爱的事情...',
      reportId: 'report-001'
    },
    {
      id: 'record-002',
      mbti: 'INTJ',
      timestamp: '2024-01-12 09:15',
      content: '完成了一个重要的项目，虽然过程很艰难，但结果很满意。我发现自己在压力下反而能发挥出最好的水平。接下来要开始规划下一个季度的目标了...',
      reportId: 'report-002'
    },
    {
      id: 'record-003',
      mbti: 'ENFP',
      timestamp: '2024-01-10 20:45',
      content: '和朋友们聚会真的太开心了！我们聊了很多有趣的话题，从旅行到美食，从电影到音乐。我喜欢这种充满活力的氛围，每次和朋友们在一起都能获得很多正能量...',
      reportId: 'report-003'
    },
    {
      id: 'record-004',
      mbti: 'INFP',
      timestamp: '2024-01-08 16:20',
      content: '今天读了一本很棒的书，里面的主人公让我很有共鸣。有时候觉得自己和这个世界格格不入，但正是这种独特性让我成为了我自己。每个人都有自己的节奏...',
      reportId: 'report-004'
    }
  ]);

  // 设置页面标题
  useEffect(() => {
    const originalTitle = document.title;
    document.title = '荣格密境 - 分析历史';
    return () => { document.title = originalTitle; };
  }, []);

  // 搜索展开/收起切换
  const handleSearchToggle = () => {
    setIsSearchExpanded(!isSearchExpanded);
  };

  // 筛选展开/收起切换
  const handleFilterToggle = () => {
    setIsSearchExpanded(!isSearchExpanded);
  };

  // 查看报告
  const handleViewReport = (reportId: string) => {
    navigate(`/report-detail?reportId=${reportId}`);
  };

  // 开始删除记录
  const handleDeleteRecord = (recordId: string) => {
    setCurrentDeleteRecordId(recordId);
    setShowDeleteModal(true);
  };

  // 确认删除
  const handleConfirmDelete = () => {
    if (currentDeleteRecordId) {
      setHistoryRecords(prev => prev.filter(record => record.id !== currentDeleteRecordId));
      setSelectedRecords(prev => prev.filter(id => id !== currentDeleteRecordId));
      setShowDeleteModal(false);
      setCurrentDeleteRecordId(null);
    }
  };

  // 取消删除
  const handleCancelDelete = () => {
    setShowDeleteModal(false);
    setCurrentDeleteRecordId(null);
  };

  // 全选/取消全选
  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedRecords(historyRecords.map(record => record.id));
    } else {
      setSelectedRecords([]);
    }
  };

  // 选择单个记录
  const handleSelectRecord = (recordId: string, checked: boolean) => {
    if (checked) {
      setSelectedRecords(prev => [...prev, recordId]);
    } else {
      setSelectedRecords(prev => prev.filter(id => id !== recordId));
    }
  };

  // 批量删除
  const handleBatchDelete = () => {
    if (selectedRecords.length > 0) {
      if (window.confirm(`确定要删除选中的 ${selectedRecords.length} 条记录吗？`)) {
        setHistoryRecords(prev => prev.filter(record => !selectedRecords.includes(record.id)));
        setSelectedRecords([]);
      }
    }
  };

  // 搜索输入处理
  const handleSearchInput = (value: string) => {
    setSearchKeyword(value);
  };

  // 时间筛选处理
  const handleTimeFilterChange = (value: TimeFilter) => {
    setTimeFilter(value);
  };

  // MBTI筛选处理
  const handleMbtiFilterChange = (value: MbtiFilter) => {
    setMbtiFilter(value);
  };

  // 卡片展开/收起
  const handleCardToggle = (recordId: string) => {
    const newExpandedCards = new Set(expandedCards);
    if (newExpandedCards.has(recordId)) {
      newExpandedCards.delete(recordId);
    } else {
      newExpandedCards.add(recordId);
    }
    setExpandedCards(newExpandedCards);
  };

  // 开始首次分析
  const handleStartFirstAnalysis = () => {
    navigate('/text-input');
  };

  // 筛选记录
  const filteredRecords = historyRecords.filter(record => {
    // 搜索筛选
    if (searchKeyword) {
      const lowerKeyword = searchKeyword.toLowerCase();
      if (!record.mbti.toLowerCase().includes(lowerKeyword) && !record.content.toLowerCase().includes(lowerKeyword)) {
        return false;
      }
    }

    // MBTI筛选
    if (mbtiFilter !== 'all' && record.mbti !== mbtiFilter) {
      return false;
    }

    // 时间筛选（这里简化处理）
    if (timeFilter !== 'all') {
      // 实际应用中应该根据时间戳进行筛选
    }

    return true;
  });

  // 检查是否全选
  const isAllSelected = filteredRecords.length > 0 && selectedRecords.length === filteredRecords.length;
  const isIndeterminate = selectedRecords.length > 0 && selectedRecords.length < filteredRecords.length;

  // 获取MBTI颜色类
  const getMbtiColorClass = (mbti: string) => {
    const colorMap: { [key: string]: string } = {
      'INFJ': 'text-primary',
      'INTJ': 'text-secondary',
      'ENFP': 'text-tertiary',
      'INFP': 'text-accent'
    };
    return colorMap[mbti] || 'text-primary';
  };

  return (
    <div className={styles.pageWrapper}>
      {/* 顶部导航栏 */}
      <header className={`fixed top-0 left-0 right-0 z-50 ${styles.glassEffect}`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <h1 className="text-xl font-bold text-gray-800">分析历史</h1>
          </div>
          <div className="flex items-center space-x-4">
            <button 
              onClick={handleSearchToggle}
              className="p-2 text-gray-700 hover:text-primary transition-colors"
            >
              <i className="fas fa-search text-lg"></i>
            </button>
            <button 
              onClick={handleFilterToggle}
              className="p-2 text-gray-700 hover:text-primary transition-colors"
            >
              <i className="fas fa-filter text-lg"></i>
            </button>
          </div>
        </div>
      </header>

      {/* 搜索筛选区 */}
      <section className={`fixed top-16 left-0 right-0 z-40 ${styles.glassEffect} ${isSearchExpanded ? styles.searchExpanded : styles.searchCollapsed} transition-all duration-300`}>
        <div className="px-6 py-4">
          <div className="mb-4">
            <input 
              type="text" 
              placeholder="搜索MBTI类型或关键词..." 
              value={searchKeyword}
              onChange={(e) => handleSearchInput(e.target.value)}
              className="w-full px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <select 
              value={timeFilter}
              onChange={(e) => handleTimeFilterChange(e.target.value as TimeFilter)}
              className="px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="all">全部时间</option>
              <option value="week">本周</option>
              <option value="month">本月</option>
              <option value="earlier">更早</option>
            </select>
            <select 
              value={mbtiFilter}
              onChange={(e) => handleMbtiFilterChange(e.target.value as MbtiFilter)}
              className="px-4 py-3 bg-white/50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/50"
            >
              <option value="all">全部类型</option>
              <option value="INFJ">INFJ</option>
              <option value="INFP">INFP</option>
              <option value="ENFJ">ENFJ</option>
              <option value="ENFP">ENFP</option>
              <option value="INTJ">INTJ</option>
              <option value="INTP">INTP</option>
              <option value="ENTJ">ENTJ</option>
              <option value="ENTP">ENTP</option>
              <option value="ISTJ">ISTJ</option>
              <option value="ISFJ">ISFJ</option>
              <option value="ESTJ">ESTJ</option>
              <option value="ESFJ">ESFJ</option>
              <option value="ISTP">ISTP</option>
              <option value="ISFP">ISFP</option>
              <option value="ESTP">ESTP</option>
              <option value="ESFP">ESFP</option>
            </select>
          </div>
        </div>
      </section>

      {/* 主内容区域 */}
      <main className="pt-20 pb-20 px-6">
        {/* 批量操作栏 */}
        {selectedRecords.length > 0 && (
          <section className="mb-4">
            <div className={`${styles.glassCard} rounded-2xl p-4 flex items-center justify-between`}>
              <div className="flex items-center space-x-4">
                <input 
                  type="checkbox" 
                  checked={isAllSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = isIndeterminate;
                  }}
                  onChange={(e) => handleSelectAll(e.target.checked)}
                  className="w-5 h-5 text-primary rounded focus:ring-primary/50"
                />
                <span className="text-gray-600">已选择 {selectedRecords.length} 项</span>
              </div>
              <button 
                onClick={handleBatchDelete}
                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
              >
                <i className="fas fa-trash mr-2"></i>删除选中
              </button>
            </div>
          </section>
        )}

        {/* 历史记录列表 */}
        {filteredRecords.length > 0 ? (
          <section className="space-y-4">
            {filteredRecords.map((record) => (
              <div 
                key={record.id}
                className={`${styles.glassCard} ${styles.historyCard} rounded-2xl p-6 cursor-pointer`}
                onClick={(e) => {
                  // 如果点击的是按钮或复选框，不触发卡片点击事件
                  if ((e.target as HTMLElement).closest('button') || (e.target as HTMLElement).closest('input[type="checkbox"]')) {
                    return;
                  }
                  handleCardToggle(record.id);
                }}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className={`${styles.mbtiTag} px-3 py-1 rounded-full`}>
                      <span className={`${getMbtiColorClass(record.mbti)} font-semibold text-sm`}>{record.mbti}</span>
                    </div>
                    <span className="text-gray-500 text-sm">{record.timestamp}</span>
                  </div>
                  <input 
                    type="checkbox" 
                    checked={selectedRecords.includes(record.id)}
                    onChange={(e) => handleSelectRecord(record.id, e.target.checked)}
                    className="w-5 h-5 text-primary rounded focus:ring-primary/50"
                  />
                </div>
                <div className="mb-4">
                  <p className={`text-gray-700 text-sm leading-relaxed ${expandedCards.has(record.id) ? '' : styles.lineClamp3}`}>
                    {record.content}
                  </p>
                </div>
                <div className="flex items-center justify-between">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleViewReport(record.reportId);
                    }}
                    className={`${styles.actionButton} px-4 py-2 bg-primary text-white rounded-lg hover:bg-secondary transition-colors text-sm`}
                  >
                    <i className="fas fa-eye mr-2"></i>查看报告
                  </button>
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteRecord(record.id);
                    }}
                    className={`${styles.actionButton} p-2 text-gray-400 hover:text-red-500 transition-colors`}
                  >
                    <i className="fas fa-trash"></i>
                  </button>
                </div>
              </div>
            ))}
          </section>
        ) : (
          /* 空状态 */
          <section className="text-center py-16">
            <div className={`${styles.emptyState} rounded-3xl p-8 mx-auto max-w-sm`}>
              <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-secondary/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="fas fa-history text-primary text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-4">暂无分析记录</h3>
              <p className="text-gray-600 mb-6">开始你的第一次MBTI分析，探索真实的自己</p>
              <button 
                onClick={handleStartFirstAnalysis}
                className="w-full py-3 bg-gradient-to-r from-primary to-secondary text-white font-semibold rounded-xl hover:shadow-lg transition-all duration-300"
              >
                <i className="fas fa-magic mr-2"></i>开始分析
              </button>
            </div>
          </section>
        )}

        {/* 加载状态 */}
        {isLoading && (
          <section className="text-center py-16">
            <div className={`${styles.glassCard} rounded-3xl p-8`}>
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
              <p className="text-gray-600">加载中...</p>
            </div>
          </section>
        )}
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
          <Link to="/history" className="flex flex-col items-center space-y-1 text-primary">
            <i className="fas fa-history text-xl"></i>
            <span className="text-sm font-medium">历史</span>
          </Link>
          <Link to="/user-profile" className="flex flex-col items-center space-y-1 text-gray-500 hover:text-primary transition-colors">
            <i className="fas fa-user text-xl"></i>
            <span className="text-sm">我的</span>
          </Link>
        </div>
      </nav>

      {/* 删除确认模态框 */}
      {showDeleteModal && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={(e) => {
            if (e.target === e.currentTarget) {
              handleCancelDelete();
            }
          }}
        >
          <div className={`${styles.glassCard} rounded-2xl p-6 w-full max-w-sm`}>
            <div className="text-center">
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="fas fa-exclamation-triangle text-red-500 text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">确认删除</h3>
              <p className="text-gray-600 mb-6">删除后将无法恢复，确定要删除这条记录吗？</p>
              <div className="flex space-x-3">
                <button 
                  onClick={handleCancelDelete}
                  className="flex-1 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-colors"
                >
                  取消
                </button>
                <button 
                  onClick={handleConfirmDelete}
                  className="flex-1 py-3 bg-red-500 text-white rounded-xl hover:bg-red-600 transition-colors"
                >
                  删除
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default HistoryPage;


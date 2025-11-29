

export interface HistoryRecord {
  id: string;
  mbti: string;
  timestamp: string;
  content: string;
  reportId: string;
}

export type TimeFilter = 'all' | 'week' | 'month' | 'earlier';
export type MbtiFilter = 'all' | 'INFJ' | 'INFP' | 'ENFJ' | 'ENFP' | 'INTJ' | 'INTP' | 'ENTJ' | 'ENTP' | 'ISTJ' | 'ISFJ' | 'ESTJ' | 'ESFJ' | 'ISTP' | 'ISFP' | 'ESTP' | 'ESFP';


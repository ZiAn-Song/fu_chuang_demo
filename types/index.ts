export interface UploadFile {
  id: number;
  name: string;
  status: 'completed' | 'processing' | 'pending';
  time: string;
  size?: string;
}

export interface QueryResult {
  id: string;
  name: string;
  type: string;
  status: 'normal' | 'warning' | 'error';
  updateTime: string;
}

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp?: Date;
}

export interface MCPTool {
  id: string;
  name: string;
  icon: string;
  description: string;
}
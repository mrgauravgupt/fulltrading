// ============================================================================
// Type Definitions for FullTrading App
// ============================================================================

// ============================================================================
// Authentication Types
// ============================================================================

export interface ILoginCredentials {
  apiKey: string;
  apiSecret: string;
}

export interface IAuthState {
  isAuthenticated: boolean;
  requestToken: string | null;
  accessToken: string | null;
  userId: string | null;
  userName: string | null;
  userEmail: string | null;
  loading: boolean;
  error: string | null;
}

export interface ISessionData {
  user_id: string;
  user_name: string;
  email: string;
  user_type: string;
  broker: string;
  access_token: string;
  public_token: string;
  refresh_token?: string;
  login_time: string;
}

// ============================================================================
// Market Data Types
// ============================================================================

export interface IMarketQuote {
  instrument_token: number;
  timestamp: string;
  last_price: number | 'N/A';
  last_quantity?: number | 'N/A';
  average_price?: number | 'N/A';
  volume?: number | 'N/A';
  buy_quantity?: number | 'N/A';
  sell_quantity?: number | 'N/A';
  open?: number | 'N/A';
  high?: number | 'N/A';
  low?: number | 'N/A';
  close?: number | 'N/A';
  change?: number | 'N/A';
  change_percent?: number | 'N/A';
  ohlc?: {
    open: number | 'N/A';
    high: number | 'N/A';
    low: number | 'N/A';
    close: number | 'N/A';
  };
}

export interface INiftyData {
  symbol: string;
  name: string;
  last_price: number | 'N/A';
  change: number | 'N/A';
  change_percent: number | 'N/A';
  open: number | 'N/A';
  high: number | 'N/A';
  low: number | 'N/A';
  close: number | 'N/A';
  volume: number | 'N/A';
  timestamp: string;
}

export interface IMarketDataState {
  nifty50: INiftyData | null;
  quotes: Record<string, IMarketQuote>;
  loading: boolean;
  error: string | null;
  lastUpdated: string | null;
}

// ============================================================================
// WebSocket Types
// ============================================================================

export interface IWebSocketState {
  connected: boolean;
  connecting: boolean;
  error: string | null;
  subscriptions: number[];
}

export interface ITickData {
  instrument_token: number;
  is_tradable: boolean;
  mode: string;
  last_price: number;
  last_quantity: number;
  average_price: number;
  volume: number;
  buy_quantity: number;
  sell_quantity: number;
  ohlc: {
    open: number;
    high: number;
    low: number;
    close: number;
  };
  change: number;
  last_trade_time: Date;
  oi?: number;
  oi_day_high?: number;
  oi_day_low?: number;
  timestamp: Date;
}

// ============================================================================
// UI State Types
// ============================================================================

export interface IUIState {
  sidebarOpen: boolean;
  theme: 'light' | 'dark';
  notifications: INotification[];
}

export interface INotification {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
  read: boolean;
}

// ============================================================================
// Redux Store Types
// ============================================================================

export interface IRootState {
  auth: IAuthState;
  marketData: IMarketDataState;
  webSocket: IWebSocketState;
  ui: IUIState;
}

// ============================================================================
// API Response Types
// ============================================================================

export interface IApiResponse<T = any> {
  status: 'success' | 'error';
  data?: T;
  message?: string;
  error?: string;
}

export interface IKiteConnectError {
  status: string;
  message: string;
  error_type: string;
}

// ============================================================================
// Component Props Types
// ============================================================================

export interface ILoginPageProps {
  onLogin?: (credentials: ILoginCredentials) => void;
}

export interface IDashboardProps {
  userId: string;
  userName: string;
}

export interface IMarketCardProps {
  symbol: string;
  name: string;
  price: number | 'N/A';
  change: number | 'N/A';
  changePercent: number | 'N/A';
  loading?: boolean;
}

export interface INiftyDisplayProps {
  data: INiftyData | null;
  loading: boolean;
  error: string | null;
}

// ============================================================================
// Utility Types
// ============================================================================

export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed';

export type DataOrNA<T> = T | 'N/A';

// Helper type to make all properties optional and allow 'N/A'
export type PartialWithNA<T> = {
  [P in keyof T]?: T[P] | 'N/A';
};

// ============================================================================
// Constants
// ============================================================================

export const NIFTY_50_INSTRUMENT_TOKEN = 256265; // NSE:NIFTY 50 instrument token

export const MARKET_STATUS = {
  OPEN: 'open',
  CLOSED: 'closed',
  PRE_OPEN: 'pre_open',
  POST_CLOSE: 'post_close',
} as const;

export type MarketStatus = typeof MARKET_STATUS[keyof typeof MARKET_STATUS];
import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { IMarketDataState, INiftyData, IMarketQuote } from '../../types';

const initialState: IMarketDataState = {
  nifty50: null,
  quotes: {},
  loading: false,
  error: null,
  lastUpdated: null,
};

const marketDataSlice = createSlice({
  name: 'marketData',
  initialState,
  reducers: {
    // Set loading state
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },

    // Set NIFTY 50 data
    setNifty50Data: (state, action: PayloadAction<INiftyData>) => {
      state.nifty50 = action.payload;
      state.lastUpdated = new Date().toISOString();
      state.loading = false;
      state.error = null;
    },

    // Update NIFTY 50 data (for real-time updates)
    updateNifty50Data: (state, action: PayloadAction<Partial<INiftyData>>) => {
      if (state.nifty50) {
        state.nifty50 = { ...state.nifty50, ...action.payload };
        state.lastUpdated = new Date().toISOString();
      }
    },

    // Set market quote
    setQuote: (state, action: PayloadAction<{ symbol: string; quote: IMarketQuote }>) => {
      state.quotes[action.payload.symbol] = action.payload.quote;
      state.lastUpdated = new Date().toISOString();
    },

    // Set multiple quotes
    setQuotes: (state, action: PayloadAction<Record<string, IMarketQuote>>) => {
      state.quotes = { ...state.quotes, ...action.payload };
      state.lastUpdated = new Date().toISOString();
      state.loading = false;
      state.error = null;
    },

    // Set error
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.loading = false;
    },

    // Clear error
    clearError: (state) => {
      state.error = null;
    },

    // Clear all market data
    clearMarketData: (state) => {
      state.nifty50 = null;
      state.quotes = {};
      state.loading = false;
      state.error = null;
      state.lastUpdated = null;
    },
  },
});

export const {
  setLoading,
  setNifty50Data,
  updateNifty50Data,
  setQuote,
  setQuotes,
  setError,
  clearError,
  clearMarketData,
} = marketDataSlice.actions;

export default marketDataSlice.reducer;
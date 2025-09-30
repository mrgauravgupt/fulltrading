# Knowledge Base - AI-Powered Zerodha Trading App

> **Single Source of Truth**: This document contains stable, verified, and curated information about the project. Always check this file first before searching the codebase.

---

## ⚠️ CRITICAL REQUIREMENTS

### 🎯 Core Principles (Must Follow)

#### 1. **NO Hardcoding, Mock, or Dummy Data**
- ❌ **NEVER** use hardcoded values, mock data, or placeholder content
- ✅ **ALL** data must come from Zerodha Kite Connect API
- ✅ If real data is unavailable, display **"N/A"** instead
- ✅ Clear loading states while fetching real data

#### 2. **Frontend-Only Architecture (Phase 1)**
- ❌ **NO backend server** required initially
- ✅ Direct Zerodha API integration from React app
- ✅ Client-side token management with secure storage
- ✅ Backend will be added **only when needed** (Phase 2+)

#### 3. **OAuth WebView Flow - URL Monitoring**
- ✅ Open Zerodha login URL in WebView/Dialog
- ✅ **Detect URL navigation changes** to capture request token
- ✅ **Parse request token from URL** parameter
- ✅ Handle redirect URI mismatch gracefully

---

## 📋 Project Overview

### Project Name
**AI-Powered Zerodha Trading App**

### Description
A cross-platform trading application that integrates with Zerodha Kite Connect API to provide real-time market data, automated trading capabilities powered by AI, and comprehensive portfolio management. The app features an AI "manager" that can operate in auto or manual mode, with support for both real and test trading environments.

### Core Objectives
1. Secure Zerodha OAuth authentication and token management
2. Real-time market data streaming via WebSocket
3. AI-powered trading recommendations and automation
4. Minimalist, high-performance UI with Material UI
5. Continual learning from market data and trading outcomes
6. Risk management and compliance controls

---

## 🛠 Technology Stack

### Frontend
| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18+ | UI framework |
| TypeScript | 5+ | Type safety |
| Material UI | 5.x | Component library |
| Redux Toolkit | 2.x | State management |
| RTK Query | 2.x | API integration |
| React Router | 6.x | Routing |
| Vite | 5.x | Build tool |
| Emotion | 11.x | CSS-in-JS |

### Backend
| Technology | Version | Purpose |
|------------|---------|---------|
| Node.js | 20+ | Runtime |
| TypeScript | 5+ | Type safety |
| Express.js | 4.x | Web framework |
| Prisma | 5.x | ORM |
| PostgreSQL | 15+ | Database |
| Redis | 7+ | Caching/Sessions |
| Socket.io | 4.x | WebSocket |
| kiteconnect | Latest | Zerodha SDK |

### AI/ML
| Technology | Purpose |
|------------|---------|
| OpenAI API | Sentiment analysis, strategy refinement |
| TensorFlow.js | Local ML models (optional) |

### DevOps
| Technology | Purpose |
|------------|---------|
| Docker | Containerization |
| GitHub Actions | CI/CD |
| AWS/GCP/Azure | Cloud hosting |
| Sentry | Error tracking |
| Winston | Logging |

---

## 🏗 Project Architecture

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────┐
│                     Frontend (React)                    │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │  Login   │  │Dashboard │  │ Trading  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
└─────────────────────────────────────────────────────────┘
                         │
                         │ HTTPS/WSS
                         ▼
┌─────────────────────────────────────────────────────────┐
│                  Backend (Node.js)                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐             │
│  │   Auth   │  │  Market  │  │ Trading  │             │
│  │ Service  │  │ Service  │  │ Service  │             │
│  └──────────┘  └──────────┘  └──────────┘             │
│                                                         │
│  ┌──────────────────────────────────────┐              │
│  │        AI Manager Service            │              │
│  │  (Sense-Plan-Act Loop)               │              │
│  └──────────────────────────────────────┘              │
└─────────────────────────────────────────────────────────┘
         │                │                │
         ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│  PostgreSQL  │  │    Redis     │  │   Zerodha    │
│   (User DB)  │  │   (Cache)    │  │  Kite API    │
└──────────────┘  └──────────────┘  └──────────────┘
```

### Directory Structure

```
fulltrading/
├── frontend/                    # React application
│   ├── src/
│   │   ├── components/         # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── features/          # Redux slices
│   │   ├── services/          # API services
│   │   ├── hooks/             # Custom hooks
│   │   ├── theme/             # MUI theme
│   │   └── types/             # TypeScript types
│   └── package.json
│
├── backend/                     # Node.js application
│   ├── src/
│   │   ├── controllers/       # Route controllers
│   │   ├── services/          # Business logic
│   │   ├── models/            # Database models
│   │   ├── middleware/        # Middleware
│   │   ├── routes/            # API routes
│   │   └── utils/             # Utilities
│   └── package.json
│
└── ai-engine/                   # AI service (optional)
    └── src/
        ├── agents/            # AI agents
        ├── models/            # ML models
        └── strategies/        # Trading strategies
```

---

## 🔐 Authentication & Security

### ⭐ OAuth Flow (Phase 1 - Frontend Only)

1. User enters API key and secret in login form
2. App generates Zerodha login URL using `kite.getLoginURL()`
3. **Open URL in WebView/Dialog** (full-screen)
4. User authenticates on Zerodha (credentials + 2FA)
5. **⭐ Monitor URL navigation changes** in WebView
6. **⭐ Detect and extract request_token from URL** (despite redirect URI mismatch)
7. Frontend calls `kite.generateSession(requestToken, apiSecret)`
8. Receive access_token from Zerodha
9. **Store access token securely** in localStorage (encrypted)
10. Redirect to dashboard with authenticated session

**Critical Implementation Details**:
```typescript
// Step 2: Generate login URL
const loginUrl = kite.getLoginURL();

// Step 3: Open in WebView
<Dialog fullScreen>
  <iframe src={loginUrl} onLoad={handleUrlChange} />
</Dialog>

// Step 5-6: Monitor and extract token
const handleUrlChange = (event) => {
  const url = event.currentTarget.contentWindow?.location.href;
  if (url.includes('request_token')) {
    const token = new URL(url).searchParams.get('request_token');
    // Proceed to step 7
  }
};

// Step 7: Generate session
const session = await kite.generateSession(token, apiSecret);

// Step 8-9: Store access token
localStorage.setItem('kite_access_token', encrypt(session.access_token));
```

### Security Best Practices (Phase 1)

| Practice | Implementation |
|----------|----------------|
| API Key Storage | Frontend localStorage (user's device only) |
| Token Encryption | Encrypt before storing in localStorage |
| Session Management | Access token with 24h expiry |
| HTTPS Only | All communication over TLS |
| Input Validation | Zod schemas for all inputs |
| Error Handling | Never expose sensitive info in errors |
| URL Monitoring | Secure token extraction from OAuth redirect |

**Note**: Phase 2+ will move sensitive operations to backend for enhanced security.

---

## 📡 Zerodha Kite Connect Integration

### Official SDK
- **Package**: `kiteconnect` (npm)
- **Repository**: https://github.com/zerodha/kiteconnectjs
- **Documentation**: https://kite.trade/docs/connect/v3/

### Key Endpoints

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/session/token` | POST | Exchange request token for access token |
| `/user/profile` | GET | Get user profile |
| `/instruments` | GET | Get all instruments (CSV) |
| `/orders` | POST | Place order |
| `/orders/{order_id}` | DELETE | Cancel order |
| `/positions` | GET | Get positions |
| `/portfolio/holdings` | GET | Get holdings |

### WebSocket Connection

**Endpoint**: `wss://ws.kite.trade`

**Authentication**:
```
wss://ws.kite.trade?api_key=<API_KEY>&access_token=<ACCESS_TOKEN>
```

**Subscribe to Instruments**:
```json
{
  "a": "subscribe",
  "v": [256265, 260105]
}
```

**Tick Data Format**:
```json
{
  "instrument_token": 256265,
  "last_price": 19850.75,
  "volume": 2500000,
  "oi": 1200000,
  "change": 125.30,
  "timestamp": "2024-01-15T15:45:30Z"
}
```

### Instrument Tokens

| Symbol | Token | Exchange |
|--------|-------|----------|
| NIFTY 50 | 256265 | NSE |
| BANK NIFTY | 260105 | NSE |

**Note**: Option contract tokens change with expiry. Always fetch dynamically from `/instruments` endpoint.

### Dynamic Instrument Fetching

```typescript
// Fetch instruments
const response = await fetch('https://api.kite.trade/instruments', {
  headers: {
    'Authorization': `token ${apiKey}:${accessToken}`
  }
});

// Parse CSV
const csv = await response.text();
const instruments = parseCSV(csv);

// Filter for NIFTY/BANKNIFTY options
const filtered = instruments.filter(i => 
  (i.tradingsymbol.startsWith('NIFTY') || 
   i.tradingsymbol.startsWith('BANKNIFTY')) &&
  i.instrument_type === 'OPT' &&
  isValidExpiry(i.expiry) &&
  isValidStrike(i.strike)
);

// Cache tokens
const tokens = filtered.map(i => i.instrument_token);
```

---

## 🎨 UI/UX Design System

### Material UI Theme

**Primary Color**: Blue (#1976d2) - Trust, stability  
**Secondary Color**: Pink (#dc004e) - Accent, actions  
**Success Color**: Green (#4caf50) - Profit, positive  
**Error Color**: Red (#f44336) - Loss, negative  

**Typography**:
- Font Family: "Inter", "Roboto", sans-serif
- Scale: h1 (2.5rem) → h6 (1rem), body1 (1rem), body2 (0.875rem)

**Spacing**: 4px base unit (xs: 4px, sm: 8px, md: 16px, lg: 24px, xl: 32px)

**Border Radius**: 12px (cards), 8px (buttons, inputs)

### Component Usage Guidelines

| Component | Use Case | Example |
|-----------|----------|---------|
| Card | Container for related content | Market data, positions |
| Chip | Status indicators | Live, Pending, Cancelled |
| Button | Primary actions | Login, Place Order |
| IconButton | Secondary actions | Refresh, Settings |
| TextField | User input | API key, order quantity |
| DataGrid | Tabular data | Orders, trade history |
| Drawer | Navigation | Side menu |
| Dialog | Modals | Order confirmation |
| Snackbar | Notifications | Success/error messages |

### Responsive Breakpoints

| Breakpoint | Width | Device |
|------------|-------|--------|
| xs | 0px | Mobile portrait |
| sm | 600px | Mobile landscape |
| md | 900px | Tablet |
| lg | 1200px | Desktop |
| xl | 1536px | Large desktop |

---

## 🤖 AI Manager Architecture

### Sense-Plan-Act Loop

```typescript
class AIManager {
  // 1. SENSE: Gather market observations
  async sense(): Promise<MarketObservation> {
    return {
      marketData: await this.getMarketData(),
      sentiment: await this.getSentiment(),
      positions: await this.getPositions(),
      orderBook: await this.getOrders(),
    };
  }

  // 2. PLAN: Analyze and decide
  async plan(observation: MarketObservation): Promise<TradingDecision> {
    const signals = await this.strategy.analyze(observation);
    const risk = await this.riskManager.evaluate(signals);
    return this.learningEngine.decide(signals, risk);
  }

  // 3. ACT: Execute or suggest
  async act(decision: TradingDecision): Promise<void> {
    if (this.mode === 'auto') {
      await this.executeTrade(decision);
    } else {
      await this.suggestTrade(decision);
    }
    await this.learningEngine.learn(decision);
  }
}
```

### Operating Modes

| Mode | Description | User Action Required |
|------|-------------|---------------------|
| Auto | AI executes trades automatically | No (monitoring only) |
| Manual | AI suggests trades for approval | Yes (approve/reject) |

### Environment Modes

| Mode | Description | Real Money |
|------|-------------|-----------|
| Real | Live trading with real money | Yes |
| Test | Simulated trading (paper trading) | No |

### Risk Management

- **Max Position Size**: Configurable per user
- **Daily Loss Limit**: Auto square-off if exceeded
- **Max Open Positions**: Limit concurrent positions
- **Stop Loss**: Automatic stop-loss orders
- **EOD Square-off**: Close all positions before market close

---

## 📊 State Management

### Redux Store Structure

```typescript
interface RootState {
  auth: {
    isAuthenticated: boolean;
    user: User | null;
    loading: boolean;
    error: string | null;
  };
  
  market: {
    instruments: Instrument[];
    liveData: Record<string, TickData>;
    wsConnected: boolean;
    loading: boolean;
  };
  
  trading: {
    orders: Order[];
    positions: Position[];
    pnl: number;
    loading: boolean;
  };
  
  ai: {
    status: 'active' | 'inactive' | 'error';
    mode: 'auto' | 'manual';
    environment: 'real' | 'test';
    recommendations: Recommendation[];
    performance: PerformanceMetrics;
  };
  
  ui: {
    theme: 'light' | 'dark';
    drawerOpen: boolean;
    notifications: Notification[];
  };
}
```

---

## 🔄 API Endpoints

### Authentication

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/auth/login` | POST | Initiate OAuth flow |
| `/api/auth/callback` | POST | Handle OAuth callback |
| `/api/auth/token` | POST | Exchange request token |
| `/api/auth/validate` | GET | Validate access token |
| `/api/auth/logout` | POST | Clear session |
| `/api/auth/refresh` | POST | Refresh access token |

### Market Data

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/market/instruments` | GET | Get all instruments |
| `/api/market/quote` | GET | Get quote for symbols |
| `/api/market/ohlc` | GET | Get OHLC data |
| `/ws/market` | WS | Real-time tick data |

### Trading

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/orders` | GET | Get all orders |
| `/api/orders` | POST | Place order |
| `/api/orders/:id` | PUT | Modify order |
| `/api/orders/:id` | DELETE | Cancel order |
| `/api/positions` | GET | Get positions |
| `/api/positions/:id` | DELETE | Square off position |

### AI Manager

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/ai/status` | GET | Get AI status |
| `/api/ai/start` | POST | Start AI manager |
| `/api/ai/stop` | POST | Stop AI manager |
| `/api/ai/mode` | PUT | Change mode (auto/manual) |
| `/api/ai/recommendations` | GET | Get recommendations |
| `/api/ai/performance` | GET | Get performance metrics |

---

## 🧪 Testing Strategy

### Test Types

| Type | Tool | Coverage Target |
|------|------|----------------|
| Unit Tests | Vitest | 80%+ |
| Integration Tests | Supertest | Critical paths |
| E2E Tests | Playwright | User flows |
| Performance Tests | k6 | Load scenarios |

### Critical Test Scenarios

1. **Authentication Flow**
   - Successful login
   - Failed login (invalid credentials)
   - Token expiry handling
   - Logout

2. **Real-time Data**
   - WebSocket connection
   - Tick data reception
   - Reconnection on disconnect
   - Data accuracy

3. **Order Placement**
   - Market order
   - Limit order
   - Order modification
   - Order cancellation
   - Error handling

4. **AI Manager**
   - Mode switching
   - Recommendation generation
   - Auto execution (test mode)
   - Risk controls

---

## 📈 Performance Targets

| Metric | Target | Measurement |
|--------|--------|-------------|
| Page Load Time | < 2s | Lighthouse |
| API Response Time | < 500ms | Average |
| WebSocket Latency | < 100ms | P95 |
| WebSocket Uptime | > 99% | Monthly |
| Order Execution Time | < 1s | Average |
| Frontend Bundle Size | < 500KB | Gzipped |
| Lighthouse Score | > 90 | All categories |

---

## 🚀 Deployment

### Environment Variables

**Frontend (.env)**:
```bash
VITE_API_URL=https://api.yourapp.com
VITE_WS_URL=wss://api.yourapp.com
VITE_SENTRY_DSN=your_sentry_dsn
VITE_GA_TRACKING_ID=your_ga_id
```

**Backend (.env)**:
```bash
NODE_ENV=production
PORT=3001

# Database
DATABASE_URL=postgresql://user:pass@host:5432/trading
REDIS_URL=redis://host:6379

# Zerodha
KITE_API_KEY=your_api_key
KITE_API_SECRET=your_api_secret

# Security
JWT_SECRET=your_jwt_secret
ENCRYPTION_KEY=your_encryption_key

# OpenAI
OPENAI_API_KEY=your_openai_key

# Monitoring
SENTRY_DSN=your_sentry_dsn
```

### Deployment Checklist

- [ ] Environment variables configured
- [ ] Database migrations run
- [ ] Redis connection verified
- [ ] SSL certificates installed
- [ ] CORS configured correctly
- [ ] Rate limiting enabled
- [ ] Logging configured
- [ ] Error tracking enabled
- [ ] Backup strategy in place
- [ ] Monitoring dashboards setup

---

## 📚 Phase-Wise Development

### Phase 1: Login Flow & Real-Time NIFTY Display
**Duration**: 2 weeks (9 working days)  
**Status**: Planning

**Deliverables**:
- ✅ Secure Zerodha OAuth login
- ✅ Token management and validation
- ✅ Splash screen with auto-login
- ✅ Minimal dashboard with navigation
- ✅ Real-time NIFTY50 and BANKNIFTY display
- ✅ WebSocket connection management
- ✅ Logout functionality
- ✅ Error handling and user feedback

### Phase 2: Core Trading & AI Manager
**Duration**: 4 weeks (19 working days)  
**Status**: Not Started

**Deliverables**:
- Dynamic instrument fetching
- Order placement and management
- Position tracking
- AI Manager (Sense-Plan-Act loop)
- Sentiment analysis integration
- Auto/Manual mode
- Real/Test environment
- Risk management controls
- P&L calculation
- Trade notifications

### Phase 3: Advanced Features & Optimization
**Duration**: 4 weeks (18.5 working days)  
**Status**: Not Started

**Deliverables**:
- Advanced analytics dashboard
- Custom watchlist
- Price alerts
- Strike price selector
- Deep RL model integration
- Cloud sync (optional)
- Performance optimization
- UI/UX polish
- Comprehensive testing
- Documentation
- Production deployment

---

## 🔧 Development Guidelines

### Code Style

- **TypeScript**: Strict mode enabled
- **Naming**: camelCase for variables/functions, PascalCase for components/classes
- **Imports**: Absolute imports with path aliases
- **Comments**: JSDoc for public APIs
- **Formatting**: Prettier with 2-space indentation

### Git Workflow

- **Branches**: `main` (production), `develop` (staging), `feature/*`, `bugfix/*`
- **Commits**: Conventional commits (feat, fix, docs, style, refactor, test, chore)
- **PRs**: Required for all changes, minimum 1 approval
- **CI/CD**: Automated tests on all PRs

### SOLID Principles

1. **Single Responsibility**: One reason to change per module
2. **Open/Closed**: Open for extension, closed for modification
3. **Liskov Substitution**: Subtypes must be substitutable
4. **Interface Segregation**: Prefer specific interfaces
5. **Dependency Inversion**: Depend on abstractions

---

## 📞 Support & Resources

### Documentation
- [Material UI Docs](https://mui.com/)
- [Zerodha Kite Connect](https://kite.trade/docs/connect/v3/)
- [React Docs](https://react.dev/)
- [Redux Toolkit](https://redux-toolkit.js.org/)

### Community
- GitHub Issues: For bug reports and feature requests
- Discussions: For questions and ideas

### Monitoring
- Sentry: Error tracking
- Google Analytics: Usage analytics
- CloudWatch/Stackdriver: Infrastructure monitoring

---

## 📝 Change Log

### Version 1.0.0 (Planning Phase)
- Initial project setup
- Technology stack finalized
- Architecture designed
- Phase 1 implementation plan created

---

*Last Updated: 2024-01-15*  
*Document Version: 1.0.0*
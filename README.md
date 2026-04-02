# Finance Dashboard

A modern, interactive finance dashboard built with React, Tailwind CSS, and Recharts. Track your financial activity with real-time insights, beautiful visualizations, and role-based access control.

![Finance Dashboard](https://img.shields.io/badge/React-18.2-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.3-38B2AC) ![Status](https://img.shields.io/badge/Status-Complete-success)

## 🎯 Features

### Dashboard Overview
- **Summary Cards**: Quick overview of Total Balance, Total Income, and Total Expenses
- **Balance Trend Chart**: Visualize how your balance changes over time with an interactive line chart
- **Spending Breakdown**: Pie chart showing expense distribution across categories

### Transactions Management
- **Transaction List**: Display all transactions with date, amount, category, and type
- **Advanced Filtering**: Filter by transaction type (income/expense) and category
- **Search Functionality**: Quickly find transactions by description
- **Sorting**: Automatically sorted by date (newest first)
- **Delete Capability**: Admin users can remove transactions (with confirmation)

### Smart Insights
- **Highest Spending Category**: See which category you spend the most on
- **Monthly Overview**: Quick summary of income vs. expenses
- **Smart Tips**: Context-aware recommendations based on spending patterns

### Role-Based Access Control
- **Viewer Role**: Read-only access to all financial data
- **Admin Role**: Full access including adding and deleting transactions
- **Role Switcher**: Easy toggle between roles (demonstration purpose)

### Additional Features
- **Add Transaction Modal**: Intuitive form to add new income or expense transactions
- **Data Persistence**: Automatically saves transactions to browser localStorage
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Dark Mode**: Modern dark theme for reduced eye strain
- **Beautiful UI**: Clean, intuitive design with smooth animations and transitions

## 🚀 Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn installed
- Basic knowledge of React and modern JavaScript

### Installation

1. **Clone or download the project**
   ```bash
   cd finance-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173
   ```

### Build for Production
```bash
npm run build
# or
yarn build
```

The optimized build will be in the `dist/` folder.

## 📁 Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── SummaryCards.jsx          # Top 3 summary cards (Balance, Income, Expenses)
│   │   ├── BalanceTrendChart.jsx     # Line chart for balance trend
│   │   ├── SpendingBreakdownChart.jsx # Pie chart for spending categories
│   │   ├── TransactionsTable.jsx     # Main transactions list with filters
│   │   ├── Insights.jsx              # Smart insights panel
│   │   ├── RoleSwitcher.jsx          # Role toggle (Viewer/Admin)
│   │   └── AddTransactionModal.jsx   # Modal form to add transactions
│   ├── data/
│   │   └── mockData.js               # Mock transactions (50+ entries)
│   ├── App.jsx                       # Main app component with state management
│   ├── main.jsx                      # React entry point
│   └── index.css                     # Tailwind directives and custom styles
├── index.html                        # HTML entry point
├── package.json                      # Dependencies and scripts
├── vite.config.js                    # Vite configuration
├── postcss.config.js                 # PostCSS configuration
├── tailwind.config.js                # Tailwind CSS configuration
└── README.md                         # This file
```

## 🔧 Technical Implementation

### State Management
The app uses React's built-in `useState` and `useEffect` hooks for state management:
- `transactions`: Array of all transactions
- `role`: Current user role ('admin' or 'viewer')
- `filters`: Object containing search, type, and category filters
- `isModalOpen`: Modal visibility state

**Data Persistence**: Transactions are automatically saved to and loaded from browser localStorage.

### Component Architecture

| Component | Purpose | Props |
|-----------|---------|-------|
| `App.jsx` | Main app container, state management, layout | - |
| `SummaryCards` | Display key metrics | `transactions` |
| `BalanceTrendChart` | Line chart visualization | `transactions` |
| `SpendingBreakdownChart` | Pie chart visualization | `transactions` |
| `TransactionsTable` | List view with filters/search | `transactions`, `setTransactions`, `filters`, `setFilters`, `role` |
| `Insights` | Smart insights panel | `transactions` |
| `RoleSwitcher` | Role toggle button | `role`, `setRole` |
| `AddTransactionModal` | Add transaction form | `isOpen`, `onClose`, `onAdd` |

### Data Flow
```
App (state) 
  ├─> SummaryCards (display)
  ├─> BalanceTrendChart (display)
  ├─> SpendingBreakdownChart (display)
  ├─> TransactionsTable (display + filter/delete)
  ├─> Insights (display)
  ├─> RoleSwitcher (set role)
  └─> AddTransactionModal (add transactions)
```

## 💡 How to Use

### Switching Roles
1. Click the role switcher in the top-right
2. Select **Viewer** for read-only access
3. Select **Admin** for full permissions (add/delete)

### Adding a Transaction
1. Click the "**+ Add Transaction**" button (only visible to Admin)
2. Fill in the transaction details:
   - Description: What was the transaction for?
   - Amount: How much?
   - Type: Income or Expense?
   - Category: Which category?
   - Date: When did it happen?
3. Click "Add" to save

### Filtering Transactions
1. Use the **search box** to find by description
2. Select **type** to filter by Income/Expense
3. Select **category** to filter by spending category
4. Filters combine (AND logic)

### Viewing Insights
1. Check the "Smart Insights" panel on the right
2. See your highest spending category
3. Get monthly income vs. expense comparison
4. Read contextual spending tips

## 📊 Mock Data

The app comes with **50 realistic transactions** spanning February-March 2026, including:
- **Income**: Salary, Freelance work, Investments
- **Expenses**: Food, Housing, Utilities, Transport, Entertainment, Shopping

Categories are automatically populated based on transaction type, and the data is fully interactive.

## 🎨 Design Decisions

### Dark Theme
- Reduces eye strain for financial tracking
- Modern, professional appearance
- Easier on battery for OLED screens

### Component Composition
- Each component has a single responsibility
- Props are minimal and clear
- Easy to test and reuse

### Color Scheme
- **Emerald Green (#10b981)** for positive values (income)
- **Red (#ef4444)** for negative values (expenses)
- **Zinc Gray (#27272a-#fafafa)** for neutral elements

### Responsive Design
- Mobile-first approach
- Flexbox and CSS Grid for layouts
- Works seamlessly from 320px to 4K screens

## 🔐 Role-Based Features

### Viewer Role
✅ View all dashboard data  
✅ View transactions list  
✅ Filter and search transactions  
✅ View insights  
❌ Add transactions  
❌ Delete transactions  

### Admin Role
✅ All Viewer permissions  
✅ Add new transactions  
✅ Delete transactions  
✅ Manage transaction data  

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Optional Enhancements (Not Implemented)

These features could strengthen the submission further:
- Dark/Light mode toggle
- Data export (CSV/PDF)
- Advanced date range filtering
- Budget goals and tracking
- Transaction categories management
- Monthly comparison charts
- Recurring transactions
- Receipt/attachment uploads

## 📝 Notes

- All data is stored in browser localStorage
- No backend required - fully frontend-based
- Mock data includes 50 realistic transactions
- The app is designed for demonstration purposes
- Perfect for learning React component design and state management

## 🎓 Learning Outcomes

This project demonstrates:
- ✅ React hooks (useState, useEffect, useMemo)
- ✅ Component composition and reusability
- ✅ State management patterns
- ✅ Data visualization with Recharts
- ✅ Responsive design with Tailwind CSS
- ✅ Form handling and validation
- ✅ Browser storage (localStorage)
- ✅ Modern UI/UX principles
- ✅ Clean, maintainable code structure

## 📄 License

This project is open source and available for educational purposes.

---

**Created with ❤️ for the Frontend Developer Internship Assignment**

For questions or improvements, feel free to reach out!

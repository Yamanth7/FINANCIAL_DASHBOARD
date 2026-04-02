# Development Guide

## 🛠️ Common Commands

### Development
```bash
# Start dev server
npm run dev

# Run on specific port
npm run dev -- --port 5174

# Build for production
npm run build

# Preview production build
npm run preview
```

### Project Setup
```bash
# Install dependencies
npm install

# Add new package
npm install package-name

# Remove package
npm uninstall package-name

# Update dependencies
npm update
```

## 📁 File Organization

### Components
All React components are in `src/components/`:
- **Presentational**: Receive props, display data (e.g., SummaryCards)
- **Container**: Manage state (e.g., App)
- **Modal**: Overlay dialogs (e.g., AddTransactionModal)

### Data
`src/data/mockData.js`:
- Export `initialTransactions` array
- Export `calculateSummary` helper function
- Easy to replace with API calls later

### Styling
- **Tailwind CSS**: Primary styling (utility-first)
- **Custom CSS**: `src/index.css` for global styles
- **Dark mode**: Built-in with Tailwind's dark mode

## 🔄 Data Flow Architecture

```
User Input
    ↓
Event Handler (onClick, onChange)
    ↓
State Update (setTransactions, setRole, etc.)
    ↓
ComponentRe-render
    ↓
localStorage.setItem() [Auto-save]
    ↓
Display Updated UI
```

## 🧪 Testing Patterns

### Unit Testing (When Needed)
```javascript
// Example: Test SummaryCards calculation
import { calculateSummary } from './data/mockData';

test('calculateSummary works correctly', () => {
  const transactions = [
    { amount: 1000, type: 'income' },
    { amount: -500, type: 'expense' }
  ];
  const result = calculateSummary(transactions);
  expect(result.totalBalance).toBe(500);
});
```

### Component Testing
- Test with different props
- Test role-based visibility
- Test event handlers
- Test empty states

## 🔧 Extending the Project

### Add a New Transaction Type
1. Update `mockData.js` - add new category
2. Update `TransactionsTable.jsx` - add to category filter options
3. Update `AddTransactionModal.jsx` - add to category list
4. Update component calculations if needed

### Add a New Chart
1. Create `src/components/NewChart.jsx`
2. Import Recharts components
3. Process transaction data
4. Add to `App.jsx` layout
5. Style with Tailwind classes

### Add localStorage Features
1. Import `useEffect` from react
2. Use `localStorage.getItem()` to load
3. Use `localStorage.setItem()` to save
4. Handle JSON serialization

### Connect to Backend API
Replace localStorage with API calls:
```javascript
// Before: localStorage
const saved = localStorage.getItem('financeTransactions');

// After: API
const response = await fetch('/api/transactions');
const saved = await response.json();
```

## 📊 Component Responsibility Matrix

| Component | State | Props | Renders |
|-----------|-------|-------|---------|
| App | All | None | Page structure |
| SummaryCards | None | transactions | 3 cards |
| BalanceTrendChart | None | transactions | Line chart |
| SpendingBreakdownChart | None | transactions | Pie chart |
| TransactionsTable | None | transactions, role, filters | Table + filters |
| Insights | None | transactions | Insights panel |
| RoleSwitcher | None | role, setRole | Role buttons |
| AddTransactionModal | None | isOpen, onClose, onAdd | Modal form |

## 🐛 Debugging Tips

### Check if data is persisting
```javascript
// In browser console
localStorage.getItem('financeTransactions')
// Should show JSON array of transactions
```

### Verify component props
```javascript
// Add console.logs in component
console.log('Props:', { transactions, role, filters });
```

### Check React DevTools
1. Open browser DevTools
2. Go to "React" tab
3. Inspect component tree
4. View props and state values

### Check Console for Errors
- Most common: Missing dependencies in useEffect
- Type errors from undefined props
- localStorage quota exceeded

## 🎨 Styling Guidelines

### Tailwind Class Organization
```jsx
{/* Order: Layout → Display → Spacing → Border → Color → Typography */}
<div className="flex items-center gap-2 px-4 py-2 border border-zinc-800 rounded-xl bg-zinc-900 text-white font-medium">
```

### Color Palette
- **Background**: zinc-900, zinc-800
- **Border**: zinc-800, zinc-700
- **Text**: zinc-100, zinc-300, zinc-500
- **Accent**: emerald-500, emerald-600
- **Alert**: red-500, red-600
- **Success**: emerald-400

### Responsive Classes
```jsx
// Mobile first approach
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
```

## 📦 Dependencies

### Required
- **react**: UI library
- **react-dom**: DOM rendering
- **recharts**: Charts and graphs
- **lucide-react**: Icons

### Build Tools
- **vite**: Build tool and dev server
- **tailwindcss**: Utility CSS
- **postcss**: CSS processing
- **autoprefixer**: CSS vendor prefixes

## 🚀 Performance Optimization

### Current Implementation
- ✅ useMemo for filtered transactions
- ✅ Efficient event handlers
- ✅ Proper dependency arrays

### Potential Improvements
- Component-level memoization with React.memo()
- Virtual scrolling for large transaction lists
- Code splitting with React.lazy()
- Image optimization (if added)

## 🔐 Security Considerations

### Current Implementation
- localStorage for client-side data only
- No sensitive data exposed in code
- Form validation before processing
- Safe DOM rendering (React auto-escapes)

### Production Considerations
- Sanitize user input (if backend is added)
- Validate data on backend
- Use HTTPS for API calls
- Implement proper authentication
- Never store sensitive data in localStorage

## 📝 Code Style

### Variable Naming
```javascript
// Good
const isModalOpen = true;
const totalExpenses = 5000;
const handleAddTransaction = () => {};

// Avoid
const modal_open = true;
const TEX = 5000;
const add = () => {};
```

### Function Structure
```javascript
// 1. Imports
import { useState } from 'react';

// 2. Component definition
export default function MyComponent({ prop1, prop2 }) {
  // 3. State
  const [state, setState] = useState(null);

  // 4. Effects
  useEffect(() => {
    // Effect logic
  }, []);

  // 5. Handlers
  const handleClick = () => {
    setState(newValue);
  };

  // 6. Render
  return <div onClick={handleClick}>{state}</div>;
}
```

## 🤝 Contributing Code

### Before Committing
1. Run `npm run build` - ensure no errors
2. Test in browser - verify functionality
3. Check console - no errors/warnings
4. Test responsiveness - mobile, tablet, desktop
5. Review code - follow style guide

### Common Mistakes to Avoid
- ❌ Missing dependencies in useEffect
- ❌ Direct DOM manipulation
- ❌ State mutations
- ❌ Props changing component behavior unexpectedly
- ❌ Hardcoded values in components

## 📚 Resources

### Learning
- React docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com/docs
- Recharts: https://recharts.org
- Lucide React: https://lucide.dev

### Tools
- VS Code: Code editor
- React DevTools: Browser extension
- Tailwind CSS IntelliSense: VS Code extension
- Prettier: Code formatter

## ✅ Pre-Deployment Checklist

- [ ] All features working
- [ ] No console errors
- [ ] localStorage working
- [ ] Responsive on mobile
- [ ] Forms validate correctly
- [ ] Role switching works
- [ ] Charts render properly
- [ ] README updated
- [ ] No sensitive data in code
- [ ] Dependencies listed in package.json

---

**Happy coding! 🎉**

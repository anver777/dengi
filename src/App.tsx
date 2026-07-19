import { useState, useEffect, useMemo } from 'react';

// Типы данных
type TransactionType = 'income' | 'expense';

interface Transaction {
  id: string;
  type: TransactionType;
  amount: number;
  category: string;
  description: string;
  date: string;
}

interface Category {
  id: string;
  name: string;
  icon: string;
  type: TransactionType;
  color: string;
}

interface Budget {
  category: string;
  limit: number;
  spent: number;
}

interface FinancialGoal {
  id: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  icon: string;
  color: string;
}

// Категории с цветами
const defaultCategories: Category[] = [
  { id: '1', name: 'Зарплата', icon: '💰', type: 'income', color: '#00ff88' },
  { id: '2', name: 'Фриланс', icon: '💻', type: 'income', color: '#00d4ff' },
  { id: '3', name: 'Инвестиции', icon: '📈', type: 'income', color: '#ff00ff' },
  { id: '4', name: 'Бизнес', icon: '💼', type: 'income', color: '#ffff00' },
  { id: '5', name: 'Другое', icon: '🎁', type: 'income', color: '#ff6600' },
  { id: '6', name: 'Еда', icon: '🍔', type: 'expense', color: '#ff4757' },
  { id: '7', name: 'Транспорт', icon: '🚗', type: 'expense', color: '#3742fa' },
  { id: '8', name: 'Жилье', icon: '🏠', type: 'expense', color: '#ff6b81' },
  { id: '9', name: 'Развлечения', icon: '🎬', type: 'expense', color: '#70a1ff' },
  { id: '10', name: 'Здоровье', icon: '🏥', type: 'expense', color: '#2ed573' },
  { id: '11', name: 'Покупки', icon: '🛍️', type: 'expense', color: '#ff4757' },
  { id: '12', name: 'Образование', icon: '📚', type: 'expense', color: '#5352ed' },
  { id: '13', name: 'Технологии', icon: '📱', type: 'expense', color: '#00d4ff' },
  { id: '14', name: 'Другое', icon: '📦', type: 'expense', color: '#a4b0be' },
];

// Иконки
function SunIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  );
}

function ChartIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
    </svg>
  );
}

function WalletIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
    </svg>
  );
}

function TrendUpIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
  );
}

function UploadIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

function TargetIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function GoalIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
    </svg>
  );
}

function ListIcon() {
  return (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
    </svg>
  );
}

// Прогресс бар бюджета
function BudgetProgress({ budget, category }: { budget: Budget; category: Category }) {
  const percentage = Math.min((budget.spent / budget.limit) * 100, 100);
  const remaining = budget.limit - budget.spent;
  const isOverBudget = remaining < 0;

  return (
    <div className="p-4 rounded-xl bg-gray-100 dark:bg-gray-900/50 border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-xl">{category.icon}</span>
          <span className="font-medium text-gray-900 dark:text-white">{category.name}</span>
        </div>
        <span className={`text-sm font-semibold ${isOverBudget ? 'text-red-500' : 'text-cyan-600 dark:text-cyan-400'}`}>
          {remaining >= 0 ? `${remaining.toLocaleString('ru-RU')} ₽` : `-${Math.abs(remaining).toLocaleString('ru-RU')} ₽`}
        </span>
      </div>
      <div className="h-2 bg-gray-300 dark:bg-gray-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-500 ${
            isOverBudget ? 'bg-red-500' : percentage > 80 ? 'bg-yellow-500' : 'bg-gradient-to-r from-cyan-500 to-blue-500'
          }`}
          style={{ width: `${Math.min(percentage, 100)}%` }}
        />
      </div>
      <div className="flex justify-between mt-2 text-xs text-gray-500 dark:text-gray-400">
        <span>{budget.spent.toLocaleString('ru-RU')} ₽ потрачено</span>
        <span>{budget.limit.toLocaleString('ru-RU')} ₽ лимит</span>
      </div>
    </div>
  );
}

// Мини график расходов по категориям
function CategoryChart({ transactions, categories }: { transactions: Transaction[]; categories: Category[] }) {
  const expenseByCategory = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    const byCategory: Record<string, number> = {};
    
    expenses.forEach(t => {
      byCategory[t.category] = (byCategory[t.category] || 0) + t.amount;
    });
    
    const total = Object.values(byCategory).reduce((sum, val) => sum + val, 0);
    
    return Object.entries(byCategory)
      .map(([name, amount]) => ({
        name,
        amount,
        percentage: total > 0 ? (amount / total) * 100 : 0,
        category: categories.find(c => c.name === name),
      }))
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);
  }, [transactions, categories]);

  if (expenseByCategory.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500 dark:text-gray-400">
        <div className="text-4xl mb-2">📊</div>
        <p className="mt-2">Нет данных для графика</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {expenseByCategory.map((item) => (
        <div key={item.name} className="flex items-center gap-3">
          <span className="text-lg w-8">{item.category?.icon || '📊'}</span>
          <div className="flex-1">
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700 dark:text-gray-300">{item.name}</span>
              <span className="text-cyan-600 dark:text-cyan-400 font-medium">{item.percentage.toFixed(1)}%</span>
            </div>
            <div className="h-2 bg-gray-300 dark:bg-gray-800 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-purple-500 transition-all duration-500"
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
          <span className="text-sm text-gray-500 dark:text-gray-400 w-20 text-right">
            {item.amount.toLocaleString('ru-RU', { maximumFractionDigits: 0 })} ₽
          </span>
        </div>
      ))}
    </div>
  );
}

// Статистика за период
function PeriodStats({ transactions, period }: { transactions: Transaction[]; period: string }) {
  const now = new Date();
  const filtered = transactions.filter(t => {
    const date = new Date(t.date);
    const diffDays = (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24);
    
    switch (period) {
      case 'week': return diffDays <= 7;
      case 'month': return diffDays <= 30;
      case 'year': return diffDays <= 365;
      default: return true;
    }
  });

  const income = filtered.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0);
  const expense = filtered.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0);

  return { income, expense, balance: income - expense, count: filtered.length };
}

// Карточка статистики
function StatCard({ title, amount, type, icon, subtitle }: { 
  title: string; 
  amount: number; 
  type: 'income' | 'expense' | 'balance' | 'savings'; 
  icon: React.ReactNode;
  subtitle?: string;
}) {
  const colors = {
    income: { from: 'from-emerald-500', to: 'to-cyan-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', text: 'text-emerald-600 dark:text-emerald-400' },
    expense: { from: 'from-rose-500', to: 'to-pink-500', bg: 'bg-rose-50 dark:bg-rose-900/20', text: 'text-rose-600 dark:text-rose-400' },
    balance: { from: 'from-violet-500', to: 'to-purple-500', bg: 'bg-violet-50 dark:bg-violet-900/20', text: 'text-violet-600 dark:text-violet-400' },
    savings: { from: 'from-amber-500', to: 'to-orange-500', bg: 'bg-amber-50 dark:bg-amber-900/20', text: 'text-amber-600 dark:text-amber-400' },
  };

  const color = colors[type];

  return (
    <div className={`p-4 sm:p-6 rounded-2xl ${color.bg} border border-gray-200 dark:border-gray-800 transition-all duration-300 hover:shadow-lg`}>
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs sm:text-sm font-medium text-gray-600 dark:text-gray-400">{title}</span>
        <div className={`p-2 sm:p-3 rounded-xl bg-gradient-to-br ${color.from} ${color.to} shadow-lg text-white`}>
          {icon}
        </div>
      </div>
      <p className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white tracking-tight">
        {type === 'balance' && amount < 0 ? '-' : type === 'expense' ? '-' : '+'}
        {Math.abs(amount).toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })}
      </p>
      {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">{subtitle}</p>}
    </div>
  );
}

// Модальное окно с оптимизацией для мобильных
function Modal({ isOpen, onClose, title, children, fullScreenOnMobile = true }: { 
  isOpen: boolean; 
  onClose: () => void; 
  title: string; 
  children: React.ReactNode;
  fullScreenOnMobile?: boolean;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
        onClick={onClose}
        aria-hidden="true"
      />
      <div className={`
        relative w-full max-w-lg 
        ${fullScreenOnMobile ? 'sm:max-h-[90vh] sm:rounded-2xl' : 'rounded-t-3xl sm:rounded-2xl'}
        max-h-[85vh] overflow-y-auto
        bg-white dark:bg-gray-900 
        border border-gray-200 dark:border-gray-800 
        shadow-2xl
        animate-slide-up
      `}>
        <div className="sticky top-0 flex items-center justify-between p-4 sm:p-6 border-b border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-900 rounded-t-3xl sm:rounded-t-2xl">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">{title}</h2>
          <button 
            onClick={onClose} 
            className="p-2 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 transition-all active:scale-95"
            aria-label="Закрыть"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="p-4 sm:p-6">{children}</div>
      </div>
    </div>
  );
}

// Форма добавления транзакции
function TransactionForm({ onAdd, categories, onClose }: { 
  onAdd: (t: Omit<Transaction, 'id'>) => void; 
  categories: Category[];
  onClose: () => void;
}) {
  const [type, setType] = useState<TransactionType>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const filteredCategories = categories.filter(c => c.type === type);

  useEffect(() => {
    if (filteredCategories.length > 0 && !filteredCategories.find(c => c.id === category)) {
      setCategory(filteredCategories[0].id);
    }
  }, [type, filteredCategories, category]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    const selectedCategory = categories.find(c => c.id === category);
    onAdd({
      type,
      amount: parseFloat(amount),
      category: selectedCategory?.name || category,
      description: description || selectedCategory?.name || '',
      date,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="flex gap-2 p-1 bg-gray-100 dark:bg-gray-800 rounded-xl">
        <button
          type="button"
          onClick={() => setType('income')}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all active:scale-95 ${
            type === 'income'
              ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 text-white shadow-lg shadow-emerald-500/30'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          💰 Доход
        </button>
        <button
          type="button"
          onClick={() => setType('expense')}
          className={`flex-1 py-3 px-4 rounded-lg font-semibold transition-all active:scale-95 ${
            type === 'expense'
              ? 'bg-gradient-to-r from-rose-500 to-pink-500 text-white shadow-lg shadow-rose-500/30'
              : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          💸 Расход
        </button>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Сумма (₽)</label>
        <input
          type="number"
          inputMode="decimal"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          placeholder="0"
          min="0"
          step="0.01"
          className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all text-lg font-semibold active:scale-[0.99]"
          required
          autoFocus
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Категория</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
          required
        >
          {filteredCategories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.icon} {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Описание</label>
        <input
          type="text"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Дополнительная информация"
          className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Дата</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
          required
        />
      </div>

      <button
        type="submit"
        className={`w-full py-4 px-4 rounded-xl font-bold text-white transition-all flex items-center justify-center gap-2 text-lg active:scale-95 ${
          type === 'income'
            ? 'bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/30'
            : 'bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 shadow-lg shadow-rose-500/30'
        }`}
      >
        <PlusIcon />
        Добавить {type === 'income' ? 'доход' : 'расход'}
      </button>
    </form>
  );
}

// Форма бюджета
function BudgetForm({ onSave, categories, existingBudgets }: { 
  onSave: (budgets: Budget[]) => void; 
  categories: Category[];
  existingBudgets: Budget[];
}) {
  const [budgets, setBudgets] = useState<Budget[]>(existingBudgets);

  const expenseCategories = categories.filter(c => c.type === 'expense');

  const updateBudget = (category: string, limit: number) => {
    setBudgets(prev => {
      const existing = prev.find(b => b.category === category);
      if (existing) {
        return prev.map(b => b.category === category ? { ...b, limit } : b);
      }
      return [...prev, { category, limit, spent: 0 }];
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(budgets);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {expenseCategories.map(cat => {
        const existing = budgets.find(b => b.category === cat.name);
        return (
          <div key={cat.id} className="flex items-center gap-3">
            <span className="text-xl w-8">{cat.icon}</span>
            <span className="flex-1 text-gray-700 dark:text-gray-300">{cat.name}</span>
            <input
              type="number"
              inputMode="numeric"
              value={existing?.limit || ''}
              onChange={(e) => updateBudget(cat.name, parseFloat(e.target.value) || 0)}
              placeholder="Лимит"
              min="0"
              className="w-28 px-3 py-3 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-95"
            />
            <span className="text-gray-500 dark:text-gray-400">₽</span>
          </div>
        );
      })}
      <button
        type="submit"
        className="w-full py-4 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-lg shadow-cyan-500/30 transition-all active:scale-95 mt-4"
      >
        💾 Сохранить бюджеты
      </button>
    </form>
  );
}

// Форма финансовой цели
function GoalForm({ onSave, onClose, existingGoal }: { 
  onSave: (goal: Omit<FinancialGoal, 'id'>) => void; 
  onClose: () => void;
  existingGoal?: FinancialGoal | null;
}) {
  const [name, setName] = useState(existingGoal?.name || '');
  const [targetAmount, setTargetAmount] = useState(existingGoal?.targetAmount.toString() || '');
  const [currentAmount, setCurrentAmount] = useState(existingGoal?.currentAmount.toString() || '0');
  const [deadline, setDeadline] = useState(existingGoal?.deadline || '');
  const [icon, setIcon] = useState(existingGoal?.icon || '🎯');
  const [color, setColor] = useState(existingGoal?.color || '#00d4ff');

  const icons = ['🎯', '🏠', '🚗', '✈️', '💻', '📱', '🎓', '💍'];
  const colors = ['#00d4ff', '#00ff88', '#ff00ff', '#ffff00', '#ff6600', '#ff4757', '#70a1ff', '#2ed573'];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name,
      targetAmount: parseFloat(targetAmount),
      currentAmount: parseFloat(currentAmount),
      deadline,
      icon,
      color,
    });
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Название цели</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Например: Новый автомобиль"
          className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Целевая сумма (₽)</label>
          <input
            type="number"
            inputMode="numeric"
            value={targetAmount}
            onChange={(e) => setTargetAmount(e.target.value)}
            placeholder="1000000"
            min="0"
            className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Текущая сумма (₽)</label>
          <input
            type="number"
            inputMode="numeric"
            value={currentAmount}
            onChange={(e) => setCurrentAmount(e.target.value)}
            placeholder="0"
            min="0"
            className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Срок достижения</label>
        <input
          type="date"
          value={deadline}
          onChange={(e) => setDeadline(e.target.value)}
          className="w-full px-4 py-4 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Иконка</label>
        <div className="flex gap-2 flex-wrap">
          {icons.map(i => (
            <button
              key={i}
              type="button"
              onClick={() => setIcon(i)}
              className={`w-12 h-12 rounded-xl text-2xl transition-all active:scale-90 ${
                icon === i ? 'bg-cyan-500 text-white' : 'bg-gray-100 dark:bg-gray-800'
              }`}
            >
              {i}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Цвет</label>
        <div className="flex gap-3 flex-wrap">
          {colors.map(c => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`w-10 h-10 rounded-full transition-all active:scale-90 ${
                color === c ? 'ring-2 ring-offset-2 ring-gray-400 dark:ring-offset-gray-900' : ''
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full py-4 px-4 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-lg shadow-cyan-500/30 transition-all active:scale-95"
      >
        {existingGoal ? '✏️ Обновить цель' : '🎯 Создать цель'}
      </button>
    </form>
  );
}

// Карточка финансовой цели
function GoalCard({ goal, onUpdate, onDelete }: { 
  goal: FinancialGoal; 
  onUpdate: (g: FinancialGoal) => void;
  onDelete: (id: string) => void;
}) {
  const percentage = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  const remaining = goal.targetAmount - goal.currentAmount;
  const daysLeft = goal.deadline ? Math.ceil((new Date(goal.deadline).getTime() - Date.now()) / (1000 * 60 * 60 * 24)) : null;

  return (
    <div className="p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div 
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
            style={{ backgroundColor: `${goal.color}20` }}
          >
            {goal.icon}
          </div>
          <div>
            <h4 className="font-bold text-gray-900 dark:text-white">{goal.name}</h4>
            <p className="text-xs text-gray-500 dark:text-gray-400">
              {daysLeft !== null && daysLeft > 0 ? `Осталось дней: ${daysLeft}` : 'Без срока'}
            </p>
          </div>
        </div>
        <div className="flex gap-1">
          <button
            onClick={() => onUpdate(goal)}
            className="p-2 rounded-lg text-gray-400 hover:text-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-all active:scale-90"
            aria-label="Редактировать"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => onDelete(goal.id)}
            className="p-2 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all active:scale-90"
            aria-label="Удалить"
          >
            <TrashIcon />
          </button>
        </div>
      </div>

      <div className="mb-3">
        <div className="flex justify-between text-xs sm:text-sm mb-2">
          <span className="text-gray-600 dark:text-gray-400">{goal.currentAmount.toLocaleString('ru-RU')} ₽ собрано</span>
          <span className="text-gray-600 dark:text-gray-400">{goal.targetAmount.toLocaleString('ru-RU')} ₽ цель</span>
        </div>
        <div className="h-3 bg-gray-200 dark:bg-gray-800 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{ 
              width: `${percentage}%`,
              backgroundColor: goal.color 
            }}
          />
        </div>
      </div>

      <div className="flex justify-between items-center">
        <span className="text-xl font-bold" style={{ color: goal.color }}>
          {percentage.toFixed(1)}%
        </span>
        <span className="text-xs text-gray-500 dark:text-gray-400">
          Осталось: {remaining.toLocaleString('ru-RU')} ₽
        </span>
      </div>
    </div>
  );
}

// Элемент списка транзакций
function TransactionItem({ transaction, onDelete, onEdit }: { 
  transaction: Transaction; 
  onDelete: (id: string) => void;
  onEdit: (t: Transaction) => void;
}) {
  const isIncome = transaction.type === 'income';
  const category = defaultCategories.find(c => c.name === transaction.category);

  return (
    <div className="group flex items-center justify-between p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 hover:border-cyan-500/50 transition-all duration-300 active:scale-[0.99]">
      <div className="flex items-center gap-3 sm:gap-4">
        <div 
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
          style={{ 
            backgroundColor: `${category?.color || '#666'}20`,
            border: `1px solid ${category?.color || '#666'}40`
          }}
        >
          {transaction.type === 'income' ? '📥' : '📤'}
        </div>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-gray-900 dark:text-white truncate">{transaction.description}</p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <span style={{ color: category?.color }}>{transaction.category}</span> • {new Date(transaction.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' })}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
        <span 
          className={`font-bold text-base sm:text-lg ${isIncome ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}
        >
          {isIncome ? '+' : '-'}{transaction.amount.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })}
        </span>
        <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(transaction)}
            className="p-2 rounded-lg text-gray-400 hover:text-cyan-500 hover:bg-cyan-50 dark:hover:bg-cyan-900/20 transition-all active:scale-90"
            aria-label="Редактировать"
          >
            <EditIcon />
          </button>
          <button
            onClick={() => onDelete(transaction.id)}
            className="p-2 rounded-lg text-gray-400 hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-900/20 transition-all active:scale-90"
            aria-label="Удалить"
          >
            <TrashIcon />
          </button>
        </div>
      </div>
    </div>
  );
}

// Компонент нижней навигации для мобильных
function MobileNav({ activeTab, setActiveTab }: { 
  activeTab: 'transactions' | 'analytics' | 'budgets' | 'goals'; 
  setActiveTab: (tab: 'transactions' | 'analytics' | 'budgets' | 'goals') => void;
}) {
  const tabs: { id: 'transactions' | 'analytics' | 'budgets' | 'goals'; label: string; icon: React.ReactNode }[] = [
    { id: 'transactions', label: 'Транзакции', icon: <ListIcon /> },
    { id: 'analytics', label: 'Аналитика', icon: <ChartIcon /> },
    { id: 'budgets', label: 'Бюджеты', icon: <TargetIcon /> },
    { id: 'goals', label: 'Цели', icon: <GoalIcon /> },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 dark:bg-gray-950/95 backdrop-blur-lg border-t border-gray-200 dark:border-gray-800 z-40 safe-area-pb">
      <div className="flex items-center justify-around py-2">
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'transactions' | 'analytics' | 'budgets' | 'goals')}
            className={`flex flex-col items-center justify-center w-full py-2 px-3 transition-all active:scale-90 ${
              activeTab === tab.id
                ? 'text-cyan-600 dark:text-cyan-400'
                : 'text-gray-400 dark:text-gray-500'
            }`}
          >
            <div className={`p-2 rounded-xl transition-all ${
              activeTab === tab.id ? 'bg-cyan-50 dark:bg-cyan-900/20' : ''
            }`}>
              {tab.icon}
            </div>
            <span className="text-xs mt-1 font-medium">{tab.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}

// Главный компонент
export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [goals, setGoals] = useState<FinancialGoal[]>([]);
  const [filter, setFilter] = useState<'all' | 'income' | 'expense'>('all');
  const [period, setPeriod] = useState<'all' | 'week' | 'month' | 'year'>('month');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showBudgetModal, setShowBudgetModal] = useState(false);
  const [showGoalModal, setShowGoalModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<FinancialGoal | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'transactions' | 'analytics' | 'budgets' | 'goals'>('transactions');

  // Загрузка данных из localStorage
  useEffect(() => {
    try {
      const savedTransactions = localStorage.getItem('neon_transactions');
      const savedBudgets = localStorage.getItem('neon_budgets');
      const savedGoals = localStorage.getItem('neon_goals');
      const savedDarkMode = localStorage.getItem('neon_darkMode');
      
      if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
      if (savedBudgets) setBudgets(JSON.parse(savedBudgets));
      if (savedGoals) setGoals(JSON.parse(savedGoals));
      if (savedDarkMode !== null) setIsDarkMode(JSON.parse(savedDarkMode));
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Сохранение транзакций
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('neon_transactions', JSON.stringify(transactions));
    }
  }, [transactions, isLoaded]);

  // Сохранение бюджетов
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('neon_budgets', JSON.stringify(budgets));
    }
  }, [budgets, isLoaded]);

  // Сохранение целей
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('neon_goals', JSON.stringify(goals));
    }
  }, [goals, isLoaded]);

  // Применение тёмной темы
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('neon_darkMode', JSON.stringify(isDarkMode));
      if (isDarkMode) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    }
  }, [isDarkMode, isLoaded]);

  // Вычисления
  const totalIncome = useMemo(() => 
    transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );
  
  const totalExpense = useMemo(() => 
    transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + t.amount, 0),
    [transactions]
  );
  
  const balance = totalIncome - totalExpense;
  const savingsRate = totalIncome > 0 ? ((totalIncome - totalExpense) / totalIncome) * 100 : 0;

  const periodStats = useMemo(() => PeriodStats({ transactions, period }), [transactions, period]);

  // Обновление потраченных сумм в бюджетах
  const budgetsWithSpent = useMemo(() => {
    return budgets.map(budget => {
      const spent = transactions
        .filter(t => t.type === 'expense' && t.category === budget.category)
        .reduce((sum, t) => sum + t.amount, 0);
      return { ...budget, spent };
    });
  }, [budgets, transactions]);

  // Фильтрация транзакций
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter(t => {
        const matchesFilter = filter === 'all' || t.type === filter;
        const matchesSearch = searchQuery === '' || 
          t.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
          t.category.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesFilter && matchesSearch;
      })
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [transactions, filter, searchQuery]);

  // Обработчики
  const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setTransactions(prev => [newTransaction, ...prev]);
  };

  const deleteTransaction = (id: string) => {
    setTransactions(prev => prev.filter(t => t.id !== id));
  };

  const editTransaction = (transaction: Transaction) => {
    deleteTransaction(transaction.id);
    setTimeout(() => {
      addTransaction({
        type: transaction.type,
        amount: transaction.amount,
        category: transaction.category,
        description: transaction.description,
        date: transaction.date,
      });
    }, 100);
  };

  const saveBudgets = (newBudgets: Budget[]) => {
    setBudgets(newBudgets);
    setShowBudgetModal(false);
  };

  const addGoal = (goal: Omit<FinancialGoal, 'id'>) => {
    const newGoal: FinancialGoal = {
      ...goal,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    setGoals(prev => [...prev, newGoal]);
    setShowGoalModal(false);
    setEditingGoal(null);
  };

  const updateGoal = (goal: FinancialGoal) => {
    setGoals(prev => prev.map(g => g.id === goal.id ? goal : g));
    setShowGoalModal(false);
    setEditingGoal(null);
  };

  const deleteGoal = (id: string) => {
    setGoals(prev => prev.filter(g => g.id !== id));
  };

  const handleEditGoal = (goal: FinancialGoal) => {
    setEditingGoal(goal);
    setShowGoalModal(true);
  };

  // Экспорт данных
  const exportData = () => {
    const data = { 
      transactions, 
      budgets, 
      goals,
      exportDate: new Date().toISOString() 
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finances-export-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  // Импорт данных
  const importData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.transactions) setTransactions(data.transactions);
        if (data.budgets) setBudgets(data.budgets);
        if (data.goals) setGoals(data.goals);
        alert('Данные успешно импортированы!');
      } catch (err) {
        alert('Ошибка импорта данных');
      }
    };
    reader.readAsText(file);
  };

  // Очистка всех данных
  const clearAllData = () => {
    if (window.confirm('Вы уверены, что хотите удалить все данные? Это действие нельзя отменить.')) {
      setTransactions([]);
      setBudgets([]);
      setGoals([]);
      localStorage.removeItem('neon_transactions');
      localStorage.removeItem('neon_budgets');
      localStorage.removeItem('neon_goals');
    }
  };

  if (!isLoaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 animate-pulse" />
          <p className="text-gray-600 dark:text-gray-400">Загрузка...</p>
        </div>
      </div>
    );
  }

  return (
    <div className={isDarkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300 pb-20 lg:pb-8">
        {/* Неоновый фон */}
        <div className="fixed inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-500/5 rounded-full blur-3xl" />
        </div>

        {/* Header */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-gray-200 dark:border-gray-800">
          <div className="max-w-7xl mx-auto px-4 py-3 sm:py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-cyan-500 via-blue-500 to-purple-500 flex items-center justify-center shadow-lg shadow-cyan-500/30 flex-shrink-0">
                  <span className="text-xl sm:text-2xl">💳</span>
                </div>
                <div className="min-w-0">
                  <h1 className="text-lg sm:text-2xl font-bold bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 dark:from-cyan-400 dark:via-blue-400 dark:to-purple-400 bg-clip-text text-transparent truncate">
                    NEON Finance
                  </h1>
                  <p className="text-xs text-gray-500 dark:text-gray-400 hidden sm:block">Профессиональный трекинг финансов</p>
                </div>
              </div>
              
              <div className="flex items-center gap-1 sm:gap-2">
                <button
                  onClick={exportData}
                  className="p-2 sm:p-3 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all active:scale-90"
                  title="Экспорт данных"
                  aria-label="Экспорт данных"
                >
                  <DownloadIcon />
                </button>
                <label className="p-2 sm:p-3 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all cursor-pointer active:scale-90">
                  <UploadIcon />
                  <input type="file" accept=".json" onChange={importData} className="hidden" aria-label="Импорт данных" />
                </label>
                <button
                  onClick={clearAllData}
                  className="p-2 sm:p-3 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-rose-600 dark:hover:text-rose-400 hover:border-rose-500/50 transition-all active:scale-90"
                  title="Очистить все данные"
                  aria-label="Очистить все данные"
                >
                  <RefreshIcon />
                </button>
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 sm:p-3 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-cyan-600 dark:hover:text-cyan-400 hover:border-cyan-500/50 transition-all active:scale-90"
                  title={isDarkMode ? 'Светлая тема' : 'Тёмная тема'}
                  aria-label={isDarkMode ? 'Светлая тема' : 'Тёмная тема'}
                >
                  {isDarkMode ? <SunIcon /> : <MoonIcon />}
                </button>
              </div>
            </div>

            {/* Навигация для десктопа */}
            <nav className="hidden lg:flex gap-2 mt-4 overflow-x-auto pb-2">
              {[
                { id: 'transactions', label: 'Транзакции', icon: <WalletIcon /> },
                { id: 'analytics', label: 'Аналитика', icon: <ChartIcon /> },
                { id: 'budgets', label: 'Бюджеты', icon: <TargetIcon /> },
                { id: 'goals', label: 'Цели', icon: <GoalIcon /> },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all whitespace-nowrap active:scale-95 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/30'
                      : 'bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white border border-gray-200 dark:border-gray-800'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>
        </header>

        {/* Main Content */}
        <main className="relative max-w-7xl mx-auto px-4 py-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 mb-6">
            <StatCard
              title="Доход"
              amount={totalIncome}
              type="income"
              icon={<TrendUpIcon />}
            />
            <StatCard
              title="Расход"
              amount={totalExpense}
              type="expense"
              icon={<TrendDownIcon />}
            />
            <StatCard
              title="Баланс"
              amount={balance}
              type="balance"
              icon={<WalletIcon />}
            />
            <StatCard
              title="Сбережения"
              amount={savingsRate}
              type="savings"
              icon={
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              }
              subtitle={`${savingsRate.toFixed(0)}%`}
            />
          </div>

          {/* Period Filter - Mobile Optimized */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div className="flex items-center gap-2 overflow-x-auto pb-2 flex-1">
              <span className="text-sm text-gray-600 dark:text-gray-400 flex-shrink-0">Период:</span>
              <div className="flex gap-1 p-1 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 flex-shrink-0">
                {[
                  { id: 'week', label: 'Нед' },
                  { id: 'month', label: 'Мес' },
                  { id: 'year', label: 'Год' },
                  { id: 'all', label: 'Всё' },
                ].map(p => (
                  <button
                    key={p.id}
                    onClick={() => setPeriod(p.id as typeof period)}
                    className={`px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all active:scale-90 ${
                      period === p.id
                        ? 'bg-cyan-500 text-white shadow-lg shadow-cyan-500/30'
                        : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              onClick={() => setShowAddModal(true)}
              className="flex items-center gap-2 px-4 sm:px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 shadow-lg shadow-cyan-500/30 transition-all active:scale-90 flex-shrink-0"
            >
              <PlusIcon />
              <span className="hidden sm:inline">Добавить</span>
            </button>
          </div>

          {/* Period Stats */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6 p-3 sm:p-4 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-1">Доход</p>
              <p className="text-sm sm:text-xl font-bold text-emerald-600 dark:text-emerald-400">+{periodStats.income.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })}</p>
            </div>
            <div className="text-center border-x border-gray-200 dark:border-gray-800">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-1">Расход</p>
              <p className="text-sm sm:text-xl font-bold text-rose-600 dark:text-rose-400">-{periodStats.expense.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })}</p>
            </div>
            <div className="text-center">
              <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mb-1">Баланс</p>
              <p className={`text-sm sm:text-xl font-bold ${periodStats.balance >= 0 ? 'text-cyan-600 dark:text-cyan-400' : 'text-rose-600 dark:text-rose-400'}`}>
                {periodStats.balance >= 0 ? '+' : ''}{periodStats.balance.toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })}
              </p>
            </div>
          </div>

          {/* Content Tabs */}
          {activeTab === 'transactions' && (
            <div className="space-y-4">
              {/* Search & Filter */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex-1 min-w-0">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="🔍 Поиск..."
                    className="w-full px-4 py-3 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 focus:border-transparent transition-all active:scale-[0.99]"
                  />
                </div>
                <div className="flex gap-1 p-1 bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 flex-shrink-0">
                  {[
                    { id: 'all', label: 'Все' },
                    { id: 'income', label: 'Доход' },
                    { id: 'expense', label: 'Расход' },
                  ].map(f => (
                    <button
                      key={f.id}
                      onClick={() => setFilter(f.id as typeof filter)}
                      className={`px-3 py-2 rounded-md text-xs sm:text-sm font-medium transition-all active:scale-90 ${
                        filter === f.id
                          ? f.id === 'income' 
                            ? 'bg-emerald-500 text-white'
                            : f.id === 'expense'
                            ? 'bg-rose-500 text-white'
                            : 'bg-cyan-500 text-white'
                          : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Transactions List */}
              {filteredTransactions.length === 0 ? (
                <div className="text-center py-12 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <div className="text-5xl mb-4">📊</div>
                  <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Нет транзакций</p>
                  <p className="text-gray-500 dark:text-gray-500 mt-2 text-sm">Добавьте первую операцию</p>
                  <button
                    onClick={() => setShowAddModal(true)}
                    className="mt-4 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all active:scale-90"
                  >
                    Добавить операцию
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredTransactions.map((transaction) => (
                    <TransactionItem
                      key={transaction.id}
                      transaction={transaction}
                      onDelete={deleteTransaction}
                      onEdit={editTransaction}
                    />
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
              <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <ChartIcon />
                  Расходы по категориям
                </h3>
                <CategoryChart transactions={transactions} categories={defaultCategories} />
              </div>
              <div className="p-4 sm:p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                  <TrendUpIcon />
                  Показатели
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Всего транзакций</span>
                    <span className="text-gray-900 dark:text-white font-bold">{transactions.length}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Средний расход</span>
                    <span className="text-gray-900 dark:text-white font-bold text-sm sm:text-base">
                      {transactions.filter(t => t.type === 'expense').length > 0
                        ? (totalExpense / transactions.filter(t => t.type === 'expense').length).toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
                        : '0 ₽'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Средний доход</span>
                    <span className="text-gray-900 dark:text-white font-bold text-sm sm:text-base">
                      {transactions.filter(t => t.type === 'income').length > 0
                        ? (totalIncome / transactions.filter(t => t.type === 'income').length).toLocaleString('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })
                        : '0 ₽'
                      }
                    </span>
                  </div>
                  <div className="flex justify-between items-center p-3 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <span className="text-sm text-gray-600 dark:text-gray-400">Доход/Расход</span>
                    <span className={`font-bold text-sm sm:text-base ${totalIncome > totalExpense ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-600 dark:text-rose-400'}`}>
                      {totalExpense > 0 ? (totalIncome / totalExpense).toFixed(2) : '∞'}x
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'budgets' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">Контроль бюджетов</h3>
                <button
                  onClick={() => setShowBudgetModal(true)}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all active:scale-90 text-sm"
                >
                  <EditIcon />
                  <span className="hidden sm:inline">Настроить</span>
                </button>
              </div>
              {budgets.filter(b => b.limit > 0).length === 0 ? (
                <div className="text-center py-12 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <div className="text-5xl mb-4">🎯</div>
                  <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Бюджеты не настроены</p>
                  <p className="text-gray-500 dark:text-gray-500 mt-2 text-sm">Установите лимиты расходов</p>
                  <button
                    onClick={() => setShowBudgetModal(true)}
                    className="mt-4 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all active:scale-90"
                  >
                    Настроить бюджеты
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  {budgetsWithSpent.filter(b => b.limit > 0).map(budget => {
                    const category = defaultCategories.find(c => c.name === budget.category);
                    if (!category) return null;
                    return (
                      <BudgetProgress
                        key={budget.category}
                        budget={budget}
                        category={category}
                      />
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-base sm:text-lg font-bold text-gray-900 dark:text-white">Финансовые цели</h3>
                <button
                  onClick={() => { setEditingGoal(null); setShowGoalModal(true); }}
                  className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-xl font-medium text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all active:scale-90 text-sm"
                >
                  <PlusIcon />
                  <span className="hidden sm:inline">Новая цель</span>
                </button>
              </div>
              {goals.length === 0 ? (
                <div className="text-center py-12 rounded-2xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                  <div className="text-5xl mb-4">🎯</div>
                  <p className="text-lg font-semibold text-gray-600 dark:text-gray-400">Нет финансовых целей</p>
                  <p className="text-gray-500 dark:text-gray-500 mt-2 text-sm">Поставьте цель и отслеживайте</p>
                  <button
                    onClick={() => { setEditingGoal(null); setShowGoalModal(true); }}
                    className="mt-4 px-6 py-3 rounded-xl font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 transition-all active:scale-90"
                  >
                    Создать цель
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
                  {goals.map(goal => (
                    <GoalCard
                      key={goal.id}
                      goal={goal}
                      onUpdate={handleEditGoal}
                      onDelete={deleteGoal}
                    />
                  ))}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Modals */}
        <Modal
          isOpen={showAddModal}
          onClose={() => setShowAddModal(false)}
          title="Новая операция"
          fullScreenOnMobile
        >
          <TransactionForm
            onAdd={addTransaction}
            categories={defaultCategories}
            onClose={() => setShowAddModal(false)}
          />
        </Modal>

        <Modal
          isOpen={showBudgetModal}
          onClose={() => setShowBudgetModal(false)}
          title="Настройка бюджетов"
          fullScreenOnMobile
        >
          <BudgetForm
            onSave={saveBudgets}
            categories={defaultCategories}
            existingBudgets={budgets}
          />
        </Modal>

        <Modal
          isOpen={showGoalModal}
          onClose={() => { setShowGoalModal(false); setEditingGoal(null); }}
          title={editingGoal ? 'Редактировать цель' : 'Новая финансовая цель'}
          fullScreenOnMobile
        >
          <GoalForm
            onSave={(goal) => {
              if (editingGoal) {
                updateGoal({ ...goal, id: editingGoal.id });
              } else {
                addGoal(goal);
              }
            }}
            onClose={() => { setShowGoalModal(false); setEditingGoal(null); }}
            existingGoal={editingGoal}
          />
        </Modal>

        {/* Нижняя навигация для мобильных */}
        <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Плавающая кнопка добавления для мобильных */}
        <button
          onClick={() => setShowAddModal(true)}
          className="lg:hidden fixed bottom-20 right-4 w-14 h-14 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 text-white shadow-lg shadow-cyan-500/50 flex items-center justify-center hover:scale-110 active:scale-95 transition-all z-30"
          aria-label="Добавить операцию"
        >
          <PlusIcon />
        </button>
      </div>
    </div>
  );
}

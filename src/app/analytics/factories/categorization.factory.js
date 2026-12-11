angular.module('app.analytics').factory('CategorizationFactory', [function() {
  const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];

  return {
    categorizeAndAggregate: (transactions) => {
      if (!transactions || transactions.length === 0) return { categorySpends: [], monthlyTrends: [] };
      const totalSpend = transactions.reduce((sum, t) => sum + t.amount, 0);
      const categoryMap = new Map();
      CATEGORIES.forEach(cat => categoryMap.set(cat, { category: cat, totalSpend: 0, transactionCount: 0, percentage: 0 }));
      transactions.forEach(t => {
        if (categoryMap.has(t.category)) {
          const catData = categoryMap.get(t.category);
          catData.totalSpend += t.amount;
          catData.transactionCount += 1;
        }
      });
      const categorySpends = Array.from(categoryMap.values()).map(cat => {
        cat.percentage = totalSpend > 0 ? ((cat.totalSpend / totalSpend) * 100).toFixed(2) : 0;
        return cat;
      });
      const monthlyMap = new Map();
      transactions.forEach(t => {
        const monthKey = new Date(t.transactionDate).toISOString().substring(0, 7);
        if (!monthlyMap.has(monthKey)) {
          monthlyMap.set(monthKey, { month: monthKey, totalSpend: 0, categoryBreakdown: [] });
        }
        monthlyMap.get(monthKey).totalSpend += t.amount;
      });
      const monthlyTrends = Array.from(monthlyMap.values()).sort((a, b) => a.month.localeCompare(b.month));
      return { categorySpends, monthlyTrends };
    }
  };
}]);
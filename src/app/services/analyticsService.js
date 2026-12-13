(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['ApiFactory', 'CategoryService', '$q', function(ApiFactory, CategoryService, $q) {
      this.getSpendingAnalytics = function(dateRange) {
        const params = {};
        if (dateRange) {
          params.startDate = dateRange.startDate;
          params.endDate = dateRange.endDate;
        }
        return ApiFactory.get('/api/transactions', params)
          .then(response => {
            const transactions = response.transactions || response;
            return this.aggregateAnalytics(transactions);
          })
          .catch(error => {
            console.error('Error fetching analytics:', error);
            const mockTransactions = [
              { amount: 125.50, category: 'Food & Dining', cardId: '1', cardName: 'Visa Platinum', transactionDate: new Date('2024-01-15') },
              { amount: 65.00, category: 'Fuel', cardId: '1', cardName: 'Visa Platinum', transactionDate: new Date('2024-01-14') },
              { amount: 450.00, category: 'Shopping', cardId: '2', cardName: 'MasterCard Gold', transactionDate: new Date('2024-01-13') },
              { amount: 89.99, category: 'Entertainment', cardId: '2', cardName: 'MasterCard Gold', transactionDate: new Date('2024-01-12') },
              { amount: 1200.00, category: 'Travel', cardId: '3', cardName: 'Amex Blue', transactionDate: new Date('2024-01-11') },
              { amount: 55.75, category: 'Utilities', cardId: '1', cardName: 'Visa Platinum', transactionDate: new Date('2024-01-10') },
              { amount: 150.00, category: 'Healthcare', cardId: '3', cardName: 'Amex Blue', transactionDate: new Date('2024-01-09') },
              { amount: 320.00, category: 'Education', cardId: '2', cardName: 'MasterCard Gold', transactionDate: new Date('2024-01-08') },
              { amount: 45.00, category: 'Miscellaneous', cardId: '1', cardName: 'Visa Platinum', transactionDate: new Date('2024-01-07') },
              { amount: 220.00, category: 'Food & Dining', cardId: '3', cardName: 'Amex Blue', transactionDate: new Date('2024-01-06') },
              { amount: 180.50, category: 'Food & Dining', cardId: '1', cardName: 'Visa Platinum', transactionDate: new Date('2023-12-20') },
              { amount: 75.00, category: 'Fuel', cardId: '2', cardName: 'MasterCard Gold', transactionDate: new Date('2023-12-18') },
              { amount: 600.00, category: 'Shopping', cardId: '3', cardName: 'Amex Blue', transactionDate: new Date('2023-12-15') }
            ];
            return this.aggregateAnalytics(mockTransactions);
          });
      };
      this.aggregateAnalytics = function(transactions) {
        const categoryMap = new Map();
        const monthMap = new Map();
        const cardMap = new Map();
        let totalSpend = 0;
        transactions.forEach(txn => {
          const amount = txn.amount || 0;
          const category = txn.category || 'Miscellaneous';
          const month = this.getMonthKey(txn.transactionDate);
          const cardId = txn.cardId;
          const cardName = txn.cardName;
          totalSpend += amount;
          if (!categoryMap.has(category)) {
            categoryMap.set(category, { category: category, amount: 0, transactionCount: 0, percentage: 0 });
          }
          const catData = categoryMap.get(category);
          catData.amount += amount;
          catData.transactionCount += 1;
          if (!monthMap.has(month)) {
            monthMap.set(month, { month: month, totalSpend: 0, categoryBreakdown: new Map() });
          }
          const monthData = monthMap.get(month);
          monthData.totalSpend += amount;
          if (!monthData.categoryBreakdown.has(category)) {
            monthData.categoryBreakdown.set(category, { category: category, amount: 0, transactionCount: 0 });
          }
          const monthCatData = monthData.categoryBreakdown.get(category);
          monthCatData.amount += amount;
          monthCatData.transactionCount += 1;
          if (!cardMap.has(cardId)) {
            cardMap.set(cardId, { cardId: cardId, cardName: cardName, totalSpend: 0, categoryBreakdown: new Map() });
          }
          const cardData = cardMap.get(cardId);
          cardData.totalSpend += amount;
          if (!cardData.categoryBreakdown.has(category)) {
            cardData.categoryBreakdown.set(category, { category: category, amount: 0, transactionCount: 0 });
          }
          const cardCatData = cardData.categoryBreakdown.get(category);
          cardCatData.amount += amount;
          cardCatData.transactionCount += 1;
        });
        categoryMap.forEach(cat => {
          cat.percentage = totalSpend > 0 ? (cat.amount / totalSpend * 100).toFixed(2) : 0;
        });
        const categorySpending = Array.from(categoryMap.values());
        const monthlyTrends = Array.from(monthMap.values()).map(m => {
          m.categoryBreakdown = Array.from(m.categoryBreakdown.values());
          return m;
        }).sort((a, b) => a.month.localeCompare(b.month));
        const cardSpending = Array.from(cardMap.values()).map(c => {
          c.categoryBreakdown = Array.from(c.categoryBreakdown.values());
          return c;
        });
        return {
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrends,
          cardSpending: cardSpending,
          dateRange: { startDate: null, endDate: null }
        };
      };
      this.getMonthKey = function(date) {
        const d = new Date(date);
        const year = d.getFullYear();
        const month = String(d.getMonth() + 1).padStart(2, '0');
        return year + '-' + month;
      };
    }]);
})();
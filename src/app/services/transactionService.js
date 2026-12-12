(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionService', ['$http', '$q', function($http, $q) {
    const service = {
      getCategorySpending: getCategorySpending,
      getMonthlyTrends: getMonthlyTrends,
      getCardTransactions: getCardTransactions,
      getTransactionHistory: getTransactionHistory
    };
    const mockTransactions = generateMockTransactions();
    function generateMockTransactions() {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      const merchants = ['Amazon', 'Walmart', 'Shell', 'Starbucks', 'Netflix', 'Uber', 'Target', 'Best Buy', 'CVS Pharmacy', 'Whole Foods'];
      const transactions = [];
      for (let i = 0; i < 150; i++) {
        const date = new Date();
        date.setDate(date.getDate() - Math.floor(Math.random() * 180));
        transactions.push({
          transactionId: 'TXN' + (1000 + i),
          cardId: 'C00' + (Math.floor(Math.random() * 5) + 1),
          amount: Math.floor(Math.random() * 5000) + 100,
          category: categories[Math.floor(Math.random() * categories.length)],
          merchant: merchants[Math.floor(Math.random() * merchants.length)],
          date: date,
          description: 'Transaction at ' + merchants[Math.floor(Math.random() * merchants.length)]
        });
      }
      return transactions.sort((a, b) => b.date - a.date);
    }
    function getCategorySpending() {
      const deferred = $q.defer();
      setTimeout(() => {
        const categoryMap = {};
        mockTransactions.forEach(txn => {
          if (!categoryMap[txn.category]) {
            categoryMap[txn.category] = {category: txn.category, totalAmount: 0, transactionCount: 0};
          }
          categoryMap[txn.category].totalAmount += txn.amount;
          categoryMap[txn.category].transactionCount++;
        });
        const totalAmount = Object.values(categoryMap).reduce((sum, cat) => sum + cat.totalAmount, 0);
        const result = Object.values(categoryMap).map(cat => ({
          ...cat,
          percentage: ((cat.totalAmount / totalAmount) * 100).toFixed(1)
        }));
        deferred.resolve(result);
      }, 600);
      return deferred.promise;
    }
    function getMonthlyTrends() {
      const deferred = $q.defer();
      setTimeout(() => {
        const monthMap = {};
        mockTransactions.forEach(txn => {
          const monthKey = txn.date.getFullYear() + '-' + String(txn.date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = {month: monthKey, totalSpend: 0, transactionCount: 0};
          }
          monthMap[monthKey].totalSpend += txn.amount;
          monthMap[monthKey].transactionCount++;
        });
        const result = Object.values(monthMap).sort((a, b) => a.month.localeCompare(b.month));
        deferred.resolve(result);
      }, 600);
      return deferred.promise;
    }
    function getCardTransactions(cardId) {
      const deferred = $q.defer();
      setTimeout(() => {
        const filtered = mockTransactions.filter(txn => txn.cardId === cardId);
        deferred.resolve(filtered);
      }, 400);
      return deferred.promise;
    }
    function getTransactionHistory(page, pageSize) {
      const deferred = $q.defer();
      setTimeout(() => {
        const start = (page - 1) * pageSize;
        const end = start + pageSize;
        const paginated = mockTransactions.slice(start, end);
        deferred.resolve({
          transactions: paginated,
          total: mockTransactions.length,
          page: page,
          pageSize: pageSize
        });
      }, 400);
      return deferred.promise;
    }
    return service;
  }]);
})();
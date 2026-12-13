(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsService', ['TransactionApiFactory', '$filter', '$q', 'NotificationService', function(TransactionApiFactory, $filter, $q, NotificationService) {
      let cachedTransactions = null;
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getCategorySpending = function(dateRange) {
        return TransactionApiFactory.fetchTransactions(dateRange)
          .then(function(transactions) {
            cachedTransactions = transactions;
            return aggregateByCategory(transactions);
          })
          .catch(function(error) {
            NotificationService.error('Failed to load spending data.');
            return $q.reject(error);
          });
      };
      this.getMonthlyTrends = function() {
        if (!cachedTransactions) {
          return TransactionApiFactory.fetchTransactions({})
            .then(function(transactions) {
              cachedTransactions = transactions;
              return aggregateByMonth(transactions);
            })
            .catch(function(error) {
              NotificationService.error('Failed to load trend data.');
              return $q.reject(error);
            });
        }
        return $q.resolve(aggregateByMonth(cachedTransactions));
      };
      this.getTransactions = function() {
        if (cachedTransactions) {
          return $q.resolve(cachedTransactions);
        }
        return TransactionApiFactory.fetchTransactions({})
          .then(function(transactions) {
            cachedTransactions = transactions;
            return transactions;
          });
      };
      function aggregateByCategory(transactions) {
        const categoryMap = {};
        CATEGORIES.forEach(function(cat) {
          categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
        });
        let totalSpend = 0;
        transactions.forEach(function(txn) {
          const cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].totalAmount += txn.amount;
            categoryMap[cat].transactionCount += 1;
            totalSpend += txn.amount;
          }
        });
        const result = [];
        CATEGORIES.forEach(function(cat) {
          const data = categoryMap[cat];
          data.percentage = totalSpend > 0 ? (data.totalAmount / totalSpend * 100) : 0;
          result.push(data);
        });
        return result;
      }
      function aggregateByMonth(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const date = new Date(txn.transactionDate);
          const key = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          if (!monthMap[key]) {
            monthMap[key] = { month: key, year: date.getFullYear(), totalSpend: 0 };
          }
          monthMap[key].totalSpend += txn.amount;
        });
        const result = [];
        Object.keys(monthMap).sort().forEach(function(key) {
          result.push(monthMap[key]);
        });
        return result;
      }
    }]);
})();
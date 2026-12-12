(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['TransactionDataFactory', '$q', function(TransactionDataFactory, $q) {
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getCategorySpending = function(filters) {
        const deferred = $q.defer();
        TransactionDataFactory.getTransactions(filters).$promise
          .then(function(transactions) {
            const categoryMap = {};
            CATEGORIES.forEach(function(cat) {
              categoryMap[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 };
            });
            let totalSpend = 0;
            transactions.forEach(function(txn) {
              const cat = txn.category || 'Miscellaneous';
              if (categoryMap[cat]) {
                categoryMap[cat].totalAmount += txn.amount;
                categoryMap[cat].transactionCount++;
                totalSpend += txn.amount;
              }
            });
            const result = [];
            CATEGORIES.forEach(function(cat) {
              if (totalSpend > 0) {
                categoryMap[cat].percentage = (categoryMap[cat].totalAmount / totalSpend) * 100;
              }
              result.push(categoryMap[cat]);
            });
            deferred.resolve(result);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
      this.getMonthlyTrends = function(filters) {
        const deferred = $q.defer();
        TransactionDataFactory.getTransactions(filters).$promise
          .then(function(transactions) {
            const monthMap = {};
            transactions.forEach(function(txn) {
              const date = new Date(txn.transactionDate);
              const key = date.getFullYear() + '-' + (date.getMonth() + 1);
              if (!monthMap[key]) {
                monthMap[key] = {
                  month: date.toLocaleString('default', { month: 'short' }),
                  year: date.getFullYear(),
                  totalSpend: 0,
                  categoryBreakdown: {}
                };
              }
              monthMap[key].totalSpend += txn.amount;
              const cat = txn.category || 'Miscellaneous';
              monthMap[key].categoryBreakdown[cat] = (monthMap[key].categoryBreakdown[cat] || 0) + txn.amount;
            });
            const trends = Object.keys(monthMap).sort().map(function(key) {
              return monthMap[key];
            });
            deferred.resolve(trends);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();
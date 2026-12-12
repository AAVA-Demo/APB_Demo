(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsService', ['$q', 'TransactionDataFactory', function($q, TransactionDataFactory) {
      this.getAnalyticsData = function(dateRange) {
        dateRange = dateRange || {};
        const filters = {};
        if (dateRange.startDate) filters.startDate = dateRange.startDate;
        if (dateRange.endDate) filters.endDate = dateRange.endDate;
        return TransactionDataFactory.getTransactions(filters)
          .then(function(transactions) {
            if (!transactions || !Array.isArray(transactions)) {
              transactions = [];
            }
            const categoryMap = {};
            let totalSpend = 0;
            transactions.forEach(function(txn) {
              const category = txn.category || 'Miscellaneous';
              const amount = txn.amount || 0;
              if (!categoryMap[category]) {
                categoryMap[category] = {
                  category: category,
                  totalAmount: 0,
                  transactionCount: 0,
                  percentage: 0
                };
              }
              categoryMap[category].totalAmount += amount;
              categoryMap[category].transactionCount += 1;
              totalSpend += amount;
            });
            const categoryBreakdown = Object.values(categoryMap);
            categoryBreakdown.forEach(function(cat) {
              cat.percentage = totalSpend > 0 ? ((cat.totalAmount / totalSpend) * 100).toFixed(2) : 0;
            });
            return {
              transactions: transactions,
              categoryBreakdown: categoryBreakdown,
              totalSpend: totalSpend,
              transactionCount: transactions.length,
              dateRange: dateRange
            };
          })
          .catch(function(error) {
            console.error('Error in AnalyticsService.getAnalyticsData:', error);
            return $q.reject(error);
          });
      };
      this.filterTransactionsByCategory = function(transactions, category) {
        if (!transactions || !Array.isArray(transactions)) {
          return [];
        }
        return transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
    }]);
})();
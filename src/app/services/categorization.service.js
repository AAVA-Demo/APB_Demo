(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', ['$filter', function($filter) {
      const categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.categorizeTransactions = function(transactions) {
        const categoryMap = {};
        categories.forEach(function(cat) {
          categoryMap[cat] = { categoryName: cat, totalSpend: 0, transactionCount: 0, percentage: 0 };
        });
        let totalAmount = 0;
        transactions.forEach(function(txn) {
          const cat = txn.category || 'Miscellaneous';
          if (categoryMap[cat]) {
            categoryMap[cat].totalSpend += txn.amount;
            categoryMap[cat].transactionCount++;
            totalAmount += txn.amount;
          }
        });
        const result = [];
        categories.forEach(function(cat) {
          if (totalAmount > 0) {
            categoryMap[cat].percentage = (categoryMap[cat].totalSpend / totalAmount) * 100;
          }
          result.push(categoryMap[cat]);
        });
        return result;
      };
      this.getMonthlyTrends = function(transactions) {
        const monthMap = {};
        transactions.forEach(function(txn) {
          const monthKey = $filter('date')(new Date(txn.transactionDate), 'yyyy-MM');
          if (!monthMap[monthKey]) {
            monthMap[monthKey] = { month: monthKey, totalSpend: 0, transactions: [] };
          }
          monthMap[monthKey].totalSpend += txn.amount;
          monthMap[monthKey].transactions.push(txn);
        });
        const trends = [];
        Object.keys(monthMap).sort().forEach(function(key) {
          const categoryBreakdown = this.categorizeTransactions(monthMap[key].transactions);
          trends.push({
            month: monthMap[key].month,
            totalSpend: monthMap[key].totalSpend,
            categoryBreakdown: categoryBreakdown
          });
        }.bind(this));
        return trends;
      };
    }]);
})();
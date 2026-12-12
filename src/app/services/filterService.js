(function() {
  'use strict';
  angular.module('creditCardApp').service('filterService', [function() {
    const self = this;
    self.filterByDateRange = function(transactions, startDate, endDate) {
      return transactions.filter(function(txn) {
        const txnDate = new Date(txn.date);
        return txnDate >= startDate && txnDate <= endDate;
      });
    };
    self.filterByCategory = function(transactions, category) {
      if (!category || category === 'All') {
        return transactions;
      }
      return transactions.filter(function(txn) {
        return txn.category === category;
      });
    };
    self.aggregateByCategory = function(transactions) {
      const categoryMap = {};
      transactions.forEach(function(txn) {
        if (!categoryMap[txn.category]) {
          categoryMap[txn.category] = { category: txn.category, totalSpend: 0, transactionCount: 0 };
        }
        categoryMap[txn.category].totalSpend += txn.amount;
        categoryMap[txn.category].transactionCount += 1;
      });
      return Object.values(categoryMap);
    };
  }]);
})();
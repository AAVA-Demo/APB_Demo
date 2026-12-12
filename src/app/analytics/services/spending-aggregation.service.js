(function() {
  'use strict';
  angular.module('creditCardApp.analytics').service('SpendingAggregationService', ['TransactionDataFactory', 'CategoryService', '$q', function(TransactionDataFactory, CategoryService, $q) {
    this.getSpendingAnalytics = () => {
      const deferred = $q.defer();
      TransactionDataFactory.fetchTransactions().then(transactions => {
        const categorySpending = this.aggregateByCategory(transactions);
        const monthlyTrends = this.calculateMonthlyTrends(transactions);
        deferred.resolve({
          categorySpending: categorySpending,
          monthlyTrends: monthlyTrends,
          totalTransactions: transactions.length,
          totalSpend: transactions.reduce((sum, t) => sum + t.amount, 0)
        });
      }, error => {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    this.aggregateByCategory = (transactions) => {
      const categories = CategoryService.getCategories();
      const totals = {};
      categories.forEach(cat => { totals[cat] = { category: cat, totalAmount: 0, transactionCount: 0, percentage: 0 }; });
      transactions.forEach(txn => {
        if (totals[txn.category]) {
          totals[txn.category].totalAmount += txn.amount;
          totals[txn.category].transactionCount++;
        }
      });
      const grandTotal = Object.values(totals).reduce((sum, cat) => sum + cat.totalAmount, 0);
      Object.values(totals).forEach(cat => {
        cat.percentage = grandTotal > 0 ? ((cat.totalAmount / grandTotal) * 100).toFixed(1) : 0;
      });
      return Object.values(totals).filter(cat => cat.totalAmount > 0);
    };
    this.calculateMonthlyTrends = (transactions) => {
      const monthlyData = {};
      transactions.forEach(txn => {
        const month = txn.date.substring(0, 7);
        if (!monthlyData[month]) {
          monthlyData[month] = { month: month, totalSpend: 0, transactions: [] };
        }
        monthlyData[month].totalSpend += txn.amount;
        monthlyData[month].transactions.push(txn);
      });
      return Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
    };
  }]);
})();
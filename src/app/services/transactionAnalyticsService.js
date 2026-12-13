(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('transactionAnalyticsService', ['transactionDataFactory', '$q', function(transactionDataFactory, $q) {
      this.getSpendingInsights = function() {
        const deferred = $q.defer();
        transactionDataFactory.fetchTransactions(12).then(function(transactions) {
          const categoryData = {};
          const monthlyData = {};
          let totalSpend = 0;
          transactions.forEach(txn => {
            totalSpend += txn.amount;
            if (!categoryData[txn.category]) {
              categoryData[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0 };
            }
            categoryData[txn.category].totalAmount += txn.amount;
            categoryData[txn.category].transactionCount += 1;
            const monthKey = `${txn.date.getFullYear()}-${String(txn.date.getMonth() + 1).padStart(2, '0')}`;
            if (!monthlyData[monthKey]) {
              monthlyData[monthKey] = { month: monthKey, totalSpend: 0, categoryBreakdown: {} };
            }
            monthlyData[monthKey].totalSpend += txn.amount;
          });
          Object.keys(categoryData).forEach(cat => {
            categoryData[cat].percentage = (categoryData[cat].totalAmount / totalSpend) * 100;
          });
          const categoryArray = Object.values(categoryData);
          const trendArray = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
          deferred.resolve({ categoryData: categoryArray, trendData: trendArray });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      this.recalculateForCategory = function(category) {
        const deferred = $q.defer();
        transactionDataFactory.fetchTransactions(12).then(function(transactions) {
          const filtered = category ? transactions.filter(t => t.category === category) : transactions;
          const categoryData = {};
          const monthlyData = {};
          let totalSpend = 0;
          filtered.forEach(txn => {
            totalSpend += txn.amount;
            if (!categoryData[txn.category]) {
              categoryData[txn.category] = { category: txn.category, totalAmount: 0, transactionCount: 0, percentage: 0 };
            }
            categoryData[txn.category].totalAmount += txn.amount;
            categoryData[txn.category].transactionCount += 1;
            const monthKey = `${txn.date.getFullYear()}-${String(txn.date.getMonth() + 1).padStart(2, '0')}`;
            if (!monthlyData[monthKey]) {
              monthlyData[monthKey] = { month: monthKey, totalSpend: 0 };
            }
            monthlyData[monthKey].totalSpend += txn.amount;
          });
          Object.keys(categoryData).forEach(cat => {
            categoryData[cat].percentage = totalSpend > 0 ? (categoryData[cat].totalAmount / totalSpend) * 100 : 0;
          });
          const categoryArray = Object.values(categoryData);
          const trendArray = Object.values(monthlyData).sort((a, b) => a.month.localeCompare(b.month));
          deferred.resolve({ categoryData: categoryArray, trendData: trendArray });
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('analyticsModule').service('AnalyticsService', ['$http', '$q', '$filter', function($http, $q, $filter) {
    var mockTransactions = [
      { transactionId: 'T001', cardId: 'C001', amount: 2500, category: 'Food & Dining', merchant: 'Restaurant ABC', transactionDate: new Date('2024-01-15'), description: 'Dinner' },
      { transactionId: 'T002', cardId: 'C001', amount: 5000, category: 'Fuel', merchant: 'Petrol Pump XYZ', transactionDate: new Date('2024-01-18'), description: 'Fuel' },
      { transactionId: 'T003', cardId: 'C002', amount: 15000, category: 'Shopping', merchant: 'Mall Store', transactionDate: new Date('2024-01-20'), description: 'Clothing' },
      { transactionId: 'T004', cardId: 'C002', amount: 8000, category: 'Travel', merchant: 'Airlines', transactionDate: new Date('2024-01-22'), description: 'Flight ticket' },
      { transactionId: 'T005', cardId: 'C003', amount: 3000, category: 'Entertainment', merchant: 'Cinema', transactionDate: new Date('2024-01-25'), description: 'Movie tickets' },
      { transactionId: 'T006', cardId: 'C001', amount: 2000, category: 'Utilities', merchant: 'Electric Company', transactionDate: new Date('2024-01-28'), description: 'Electricity bill' },
      { transactionId: 'T007', cardId: 'C002', amount: 4500, category: 'Healthcare', merchant: 'Hospital', transactionDate: new Date('2024-02-01'), description: 'Medical checkup' },
      { transactionId: 'T008', cardId: 'C003', amount: 10000, category: 'Education', merchant: 'Online Course', transactionDate: new Date('2024-02-05'), description: 'Course fee' },
      { transactionId: 'T009', cardId: 'C001', amount: 1500, category: 'Miscellaneous', merchant: 'General Store', transactionDate: new Date('2024-02-08'), description: 'Misc items' }
    ];
    this.getCategorySpending = function(dateRange) {
      var deferred = $q.defer();
      setTimeout(function() {
        var filteredTransactions = mockTransactions;
        if (dateRange && dateRange.from && dateRange.to) {
          filteredTransactions = mockTransactions.filter(function(t) {
            return t.transactionDate >= dateRange.from && t.transactionDate <= dateRange.to;
          });
        }
        var categoryMap = {};
        var totalAmount = 0;
        filteredTransactions.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = { category: t.category, totalAmount: 0, transactionCount: 0 };
          }
          categoryMap[t.category].totalAmount += t.amount;
          categoryMap[t.category].transactionCount++;
          totalAmount += t.amount;
        });
        var result = Object.keys(categoryMap).map(function(key) {
          var cat = categoryMap[key];
          cat.percentage = ((cat.totalAmount / totalAmount) * 100).toFixed(2);
          return cat;
        });
        deferred.resolve(result);
      }, 500);
      return deferred.promise;
    };
    this.getMonthlyTrends = function(months) {
      var deferred = $q.defer();
      setTimeout(function() {
        var monthlyData = [];
        for (var i = months - 1; i >= 0; i--) {
          var date = new Date();
          date.setMonth(date.getMonth() - i);
          var monthKey = date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0');
          var monthTransactions = mockTransactions.filter(function(t) {
            var tDate = new Date(t.transactionDate);
            return tDate.getFullYear() === date.getFullYear() && tDate.getMonth() === date.getMonth();
          });
          var totalSpend = monthTransactions.reduce(function(sum, t) { return sum + t.amount; }, 0);
          monthlyData.push({ month: monthKey, totalSpend: totalSpend });
        }
        deferred.resolve(monthlyData);
      }, 600);
      return deferred.promise;
    };
  }]);
})();
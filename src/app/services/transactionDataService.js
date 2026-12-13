(function() {
  'use strict';
  angular.module('creditCardApp').service('transactionDataService', ['$http', '$q', function($http, $q) {
    var self = this;
    var mockTransactions = [
      { transactionId: 't001', cardId: 'card001', amount: 125.50, category: 'Food & Dining', date: new Date('2024-01-15'), description: 'Restaurant' },
      { transactionId: 't002', cardId: 'card001', amount: 60.00, category: 'Fuel', date: new Date('2024-01-16'), description: 'Gas Station' },
      { transactionId: 't003', cardId: 'card002', amount: 250.00, category: 'Shopping', date: new Date('2024-01-17'), description: 'Online Store' },
      { transactionId: 't004', cardId: 'card001', amount: 45.75, category: 'Entertainment', date: new Date('2024-01-18'), description: 'Movie Tickets' },
      { transactionId: 't005', cardId: 'card003', amount: 300.00, category: 'Education', date: new Date('2024-01-19'), description: 'Course Fee' },
      { transactionId: 't006', cardId: 'card002', amount: 150.00, category: 'Travel', date: new Date('2024-01-20'), description: 'Flight Booking' },
      { transactionId: 't007', cardId: 'card001', amount: 80.00, category: 'Utilities', date: new Date('2024-01-21'), description: 'Electric Bill' },
      { transactionId: 't008', cardId: 'card003', amount: 120.00, category: 'Healthcare', date: new Date('2024-01-22'), description: 'Pharmacy' },
      { transactionId: 't009', cardId: 'card002', amount: 95.25, category: 'Food & Dining', date: new Date('2024-01-23'), description: 'Cafe' },
      { transactionId: 't010', cardId: 'card001', amount: 200.00, category: 'Shopping', date: new Date('2024-01-24'), description: 'Electronics' }
    ];
    var generateMonthlyData = function() {
      var months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return months.map(function(month, idx) {
        return { month: month, totalSpend: 3000 + Math.random() * 2000 };
      });
    };
    self.getTransactions = function(dateRange) {
      var deferred = $q.defer();
      setTimeout(function() {
        var categoryMap = {};
        mockTransactions.forEach(function(t) {
          if (!categoryMap[t.category]) {
            categoryMap[t.category] = 0;
          }
          categoryMap[t.category] += t.amount;
        });
        var categoryBreakdown = Object.keys(categoryMap).map(function(cat) {
          return { category: cat, totalSpend: categoryMap[cat], percentage: 0 };
        });
        var total = categoryBreakdown.reduce(function(sum, item) { return sum + item.totalSpend; }, 0);
        categoryBreakdown.forEach(function(item) {
          item.percentage = total > 0 ? (item.totalSpend / total * 100).toFixed(2) : 0;
        });
        var result = {
          categoryBreakdown: categoryBreakdown,
          monthlyTrends: generateMonthlyData(),
          period: { startDate: new Date('2024-01-01'), endDate: new Date('2024-12-31') }
        };
        deferred.resolve(result);
      }, 400);
      return deferred.promise;
    };
  }]);
  transactionDataService.$inject = ['$http', '$q'];
})();
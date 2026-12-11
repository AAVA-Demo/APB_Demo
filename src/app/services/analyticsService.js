(function() {
  'use strict';
  angular.module('creditCardApp').service('analyticsService', ['$http', '$q', function($http, $q) {
    var mockTransactions = [
      {id: 't1', cardId: '1', amount: 85.50, category: 'Food & Dining', date: new Date('2024-01-15'), description: 'Restaurant', merchant: 'The Grill House'},
      {id: 't2', cardId: '1', amount: 120.00, category: 'Fuel', date: new Date('2024-01-14'), description: 'Gas Station', merchant: 'Shell'},
      {id: 't3', cardId: '2', amount: 450.00, category: 'Shopping', date: new Date('2024-01-13'), description: 'Electronics', merchant: 'Best Buy'},
      {id: 't4', cardId: '1', amount: 1200.00, category: 'Travel', date: new Date('2024-01-12'), description: 'Flight Booking', merchant: 'Airlines'},
      {id: 't5', cardId: '3', amount: 75.00, category: 'Entertainment', date: new Date('2024-01-11'), description: 'Movie Tickets', merchant: 'Cinema'},
      {id: 't6', cardId: '2', amount: 200.00, category: 'Utilities', date: new Date('2024-01-10'), description: 'Electric Bill', merchant: 'Power Co'},
      {id: 't7', cardId: '1', amount: 150.00, category: 'Healthcare', date: new Date('2024-01-09'), description: 'Pharmacy', merchant: 'CVS'},
      {id: 't8', cardId: '3', amount: 500.00, category: 'Education', date: new Date('2024-01-08'), description: 'Course Fee', merchant: 'Udemy'},
      {id: 't9', cardId: '2', amount: 95.25, category: 'Miscellaneous', date: new Date('2024-01-07'), description: 'Pet Supplies', merchant: 'PetSmart'},
      {id: 't10', cardId: '1', amount: 65.00, category: 'Food & Dining', date: new Date('2024-01-06'), description: 'Coffee Shop', merchant: 'Starbucks'}
    ];
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    this.getSpendingAnalytics = function(filters) {
      var deferred = $q.defer();
      setTimeout(function() {
        var categoryBreakdown = {};
        var totalSpend = 0;
        categories.forEach(function(cat) { categoryBreakdown[cat] = 0; });
        mockTransactions.forEach(function(t) {
          if (categoryBreakdown[t.category] !== undefined) {
            categoryBreakdown[t.category] += t.amount;
            totalSpend += t.amount;
          }
        });
        var categoryArray = categories.map(function(cat) {
          return {
            category: cat,
            totalAmount: categoryBreakdown[cat],
            transactionCount: mockTransactions.filter(function(t) { return t.category === cat; }).length,
            percentage: totalSpend > 0 ? ((categoryBreakdown[cat] / totalSpend) * 100).toFixed(1) : 0
          };
        });
        var result = {
          totalSpend: totalSpend,
          categoryBreakdown: categoryArray,
          dateRange: {startDate: new Date('2024-01-01'), endDate: new Date()},
          transactionHistory: angular.copy(mockTransactions)
        };
        deferred.resolve(result);
      }, 400);
      return deferred.promise;
    };
  }]);
})();
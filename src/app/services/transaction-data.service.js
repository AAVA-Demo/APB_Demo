(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionDataService', ['$http', '$q', function($http, $q) {
      var service = {
        getCategorySpending: getCategorySpending,
        getMonthlyTrends: getMonthlyTrends
      };
      return service;
      function getCategorySpending(userId, dateRange) {
        var params = {
          userId: userId,
          from: dateRange.from,
          to: dateRange.to
        };
        return $http.get('/api/transactions/category-spending', {params: params})
          .then(function(response) {
            return response.data;
          })
          .catch(function() {
            return generateMockCategorySpending();
          });
      }
      function getMonthlyTrends(userId, months) {
        return $http.get('/api/transactions/monthly-trends', {params: {userId: userId, months: months}})
          .then(function(response) {
            return response.data;
          })
          .catch(function() {
            return generateMockMonthlyTrends();
          });
      }
      function generateMockCategorySpending() {
        var categories = [
          {category: 'Food & Dining', totalSpend: 1250.50, transactionCount: 45, percentage: 29.4},
          {category: 'Fuel', totalSpend: 850.00, transactionCount: 12, percentage: 20.0},
          {category: 'Shopping', totalSpend: 980.75, transactionCount: 23, percentage: 23.1},
          {category: 'Travel', totalSpend: 450.00, transactionCount: 5, percentage: 10.6},
          {category: 'Entertainment', totalSpend: 320.25, transactionCount: 8, percentage: 7.5},
          {category: 'Utilities', totalSpend: 200.00, transactionCount: 4, percentage: 4.7},
          {category: 'Healthcare', totalSpend: 150.00, transactionCount: 2, percentage: 3.5},
          {category: 'Education', totalSpend: 50.00, transactionCount: 1, percentage: 1.2},
          {category: 'Miscellaneous', totalSpend: 0.00, transactionCount: 0, percentage: 0.0}
        ];
        return categories;
      }
      function generateMockMonthlyTrends() {
        var months = ['2024-07', '2024-08', '2024-09', '2024-10', '2024-11', '2024-12'];
        return months.map(function(month) {
          return {
            month: month,
            totalSpend: 3500 + Math.floor(Math.random() * 1500),
            categoryBreakdown: generateMockCategorySpending()
          };
        });
      }
    }]);
})();
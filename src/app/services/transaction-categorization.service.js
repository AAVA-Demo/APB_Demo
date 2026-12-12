(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionCategorizationService', ['$http', '$q', function($http, $q) {
      function getCategorySpending() {
        return $http.get('/api/transactions/category-spending')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Category spending fetch error:', error);
            return $q.reject(error);
          });
      }
      
      function getMockCategorySpending() {
        return $q.resolve([
          { category: 'Food & Dining', amount: 4200, transactionCount: 28, percentage: 33.7 },
          { category: 'Fuel', amount: 2800, transactionCount: 12, percentage: 22.5 },
          { category: 'Shopping', amount: 1950, transactionCount: 8, percentage: 15.6 },
          { category: 'Travel', amount: 1200, transactionCount: 3, percentage: 9.6 },
          { category: 'Entertainment', amount: 980, transactionCount: 6, percentage: 7.9 },
          { category: 'Utilities', amount: 650, transactionCount: 4, percentage: 5.2 },
          { category: 'Healthcare', amount: 420, transactionCount: 2, percentage: 3.4 },
          { category: 'Education', amount: 180, transactionCount: 1, percentage: 1.4 },
          { category: 'Miscellaneous', amount: 70, transactionCount: 2, percentage: 0.6 }
        ]);
      }
      
      return {
        getCategorySpending: getCategorySpending,
        getMockCategorySpending: getMockCategorySpending
      };
    }]);
})();
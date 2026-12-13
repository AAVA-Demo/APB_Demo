(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('AnalyticsService', ['$http', '$q', 'TransactionCategorizationService', function($http, $q, TransactionCategorizationService) {
      const API_BASE = '/api/analytics';
      this.getCategorySpending = function() {
        return $http.get(API_BASE + '/category-spending')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockData = [
              {category: 'Food & Dining', totalSpend: 15000, transactionCount: 25, percentage: 30},
              {category: 'Fuel', totalSpend: 8000, transactionCount: 15, percentage: 16},
              {category: 'Shopping', totalSpend: 12000, transactionCount: 20, percentage: 24},
              {category: 'Travel', totalSpend: 5000, transactionCount: 5, percentage: 10},
              {category: 'Entertainment', totalSpend: 4000, transactionCount: 10, percentage: 8},
              {category: 'Utilities', totalSpend: 3000, transactionCount: 8, percentage: 6},
              {category: 'Healthcare', totalSpend: 2000, transactionCount: 3, percentage: 4},
              {category: 'Education', totalSpend: 500, transactionCount: 1, percentage: 1},
              {category: 'Miscellaneous', totalSpend: 500, transactionCount: 3, percentage: 1}
            ];
            return $q.resolve(mockData);
          });
      };
      this.getCategoryDetails = function(category) {
        return $http.get(API_BASE + '/category-details', {params: {category: category}})
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            const mockData = [
              {transactionId: 'T001', amount: 500, date: new Date(), description: 'Sample transaction for ' + category}
            ];
            return $q.resolve(mockData);
          });
      };
    }]);
})();
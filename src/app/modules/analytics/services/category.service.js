(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('CategoryService', ['$http', '$q', 'AuthService', '$cacheFactory', function($http, $q, AuthService, $cacheFactory) {
      var cache = $cacheFactory('categoryCache');
      this.getCategorizedData = function() {
        var cachedData = cache.get('categoryData');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get('/api/categories/summary', {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        }).then(function(response) {
          cache.put('categoryData', response.data);
          return response.data;
        }).catch(function(error) {
          return getMockCategoryData();
        });
      };
      function getMockCategoryData() {
        return $q.resolve([
          { category: 'Food & Dining', totalSpend: 2500, transactionCount: 1, percentage: 11.5 },
          { category: 'Fuel', totalSpend: 1500, transactionCount: 1, percentage: 6.9 },
          { category: 'Shopping', totalSpend: 5000, transactionCount: 1, percentage: 23.0 },
          { category: 'Travel', totalSpend: 3000, transactionCount: 1, percentage: 13.8 },
          { category: 'Entertainment', totalSpend: 1200, transactionCount: 1, percentage: 5.5 },
          { category: 'Utilities', totalSpend: 800, transactionCount: 1, percentage: 3.7 },
          { category: 'Healthcare', totalSpend: 2000, transactionCount: 1, percentage: 9.2 },
          { category: 'Education', totalSpend: 4500, transactionCount: 1, percentage: 20.7 },
          { category: 'Miscellaneous', totalSpend: 600, transactionCount: 1, percentage: 2.8 }
        ]);
      }
    }]);
})();
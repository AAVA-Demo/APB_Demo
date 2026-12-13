(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiService', ['$http', '$q', function($http, $q) {
      var cache = {};
      var CACHE_TTL = 60000;
      this.fetchCardSummaries = function(userId) {
        var cacheKey = 'kpi_' + userId;
        if (cache[cacheKey] && (Date.now() - cache[cacheKey].timestamp < CACHE_TTL)) {
          return $q.resolve(cache[cacheKey].data);
        }
        return $http.get('/api/dashboard/kpis?userId=' + userId).then(function(response) {
          cache[cacheKey] = { data: response.data, timestamp: Date.now() };
          return response.data;
        }).catch(function() {
          var mockData = [
            { cardId: 'c1', creditLimit: 50000, currentBalance: 15000, availableCredit: 35000, monthlySpend: 8500 },
            { cardId: 'c2', creditLimit: 30000, currentBalance: 5000, availableCredit: 25000, monthlySpend: 3200 },
            { cardId: 'c3', creditLimit: 75000, currentBalance: 22000, availableCredit: 53000, monthlySpend: 12000 }
          ];
          cache[cacheKey] = { data: mockData, timestamp: Date.now() };
          return mockData;
        });
      };
    }]);
})();
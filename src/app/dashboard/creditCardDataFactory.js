(function() {
  'use strict';
  angular.module('dashboardModule').factory('CreditCardDataFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
    var cache = null;
    var cacheTime = null;
    var CACHE_DURATION = 300000;
    return {
      fetchCardSummary: function() {
        var now = new Date().getTime();
        if (cache && cacheTime && (now - cacheTime < CACHE_DURATION)) {
          return $q.resolve(cache);
        }
        return $http({
          method: 'GET',
          url: '/api/cards/summary',
          headers: AuthService.getAuthHeaders()
        }).then(function(response) {
          cache = response.data;
          cacheTime = now;
          return cache;
        }).catch(function(error) {
          if (error.status === -1 || error.status === 404) {
            var mockData = [
              {cardId: 'C001', creditLimit: 50000, currentBalance: 15000, monthlySpend: 8500},
              {cardId: 'C002', creditLimit: 100000, currentBalance: 35000, monthlySpend: 12000},
              {cardId: 'C003', creditLimit: 75000, currentBalance: 20000, monthlySpend: 9500}
            ];
            cache = mockData;
            cacheTime = now;
            return mockData;
          }
          return $q.reject(error);
        });
      }
    };
  }]);
})();
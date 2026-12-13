(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .service('DashboardService', DashboardService);
  DashboardService.$inject = ['$http', '$q', 'API_CONFIG'];
  function DashboardService($http, $q, API_CONFIG) {
    var cache = { data: null, timestamp: null, ttl: 5000 };
    this.getKPIs = function(userId) {
      var now = Date.now();
      if (cache.data && cache.timestamp && (now - cache.timestamp) < cache.ttl) {
        return $q.resolve(cache.data);
      }
      return $http.get(API_CONFIG.baseUrl + '/api/dashboard/kpis', {
        params: { userId: userId },
        timeout: API_CONFIG.timeout
      }).then(function(response) {
        cache.data = response.data;
        cache.timestamp = now;
        return response.data;
      }).catch(function(error) {
        if (cache.data) {
          return cache.data;
        }
        return $q.reject(error);
      });
    };
    this.getMockKPIs = function(userId) {
      var mockData = {
        userId: userId,
        timestamp: new Date(),
        kpis: {
          monthlySpend: 45230.50,
          totalCreditLimit: 500000,
          availableCredit: 325000,
          outstandingAmount: 175000
        },
        cardCount: 4,
        lastUpdated: new Date()
      };
      cache.data = mockData;
      cache.timestamp = Date.now();
      return $q.resolve(mockData);
    };
  }
})();
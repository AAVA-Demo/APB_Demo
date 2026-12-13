(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsEngineService', ['$http', '$q', function($http, $q) {
      var self = this;
      var baseUrl = '/api';
      var cache = {};
      var cacheTTL = 300000;
      self.getSpendingData = function(months) {
        var cacheKey = 'spending_' + months;
        var now = Date.now();
        if (cache[cacheKey] && (now - cache[cacheKey].timestamp < cacheTTL)) {
          return $q.resolve(cache[cacheKey].data);
        }
        return $http.get(baseUrl + '/analytics/spending', { params: { months: months } })
          .then(function(response) {
            cache[cacheKey] = { data: response.data, timestamp: now };
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();
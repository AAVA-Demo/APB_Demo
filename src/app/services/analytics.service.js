(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('AnalyticsService', ['$http', '$q', '$cacheFactory', 'API_CONFIG', function($http, $q, $cacheFactory, API_CONFIG) {
      var self = this;
      var cache = $cacheFactory('analyticsCache');
      self.getCategorySpending = function() {
        var cachedData = cache.get('categorySpending');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.categorySpending)
          .then(function(response) {
            cache.put('categorySpending', response.data);
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching category spending:', error);
            return $q.reject(error);
          });
      };
      self.getMonthlyTrends = function() {
        var cachedData = cache.get('monthlyTrends');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.monthlyTrends)
          .then(function(response) {
            cache.put('monthlyTrends', response.data);
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching monthly trends:', error);
            return $q.reject(error);
          });
      };
    }]);
})();
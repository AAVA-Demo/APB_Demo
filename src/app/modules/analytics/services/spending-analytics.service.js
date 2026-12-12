(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('SpendingAnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getCategorySpending = function() {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.categoryAnalytics, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Category analytics fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getMonthlyTrends = function() {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.trendAnalytics, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Trend analytics fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getCardWiseSpending = function() {
        var deferred = $q.defer();
        $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.cardAnalytics, {
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          console.error('Card analytics fetch error:', error);
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
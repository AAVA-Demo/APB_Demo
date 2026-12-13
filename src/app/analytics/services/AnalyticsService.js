(function() {
  'use strict';
  angular.module('analytics.module')
    .factory('AnalyticsService', AnalyticsService);
  AnalyticsService.$inject = ['$http', '$q'];
  function AnalyticsService($http, $q) {
    var service = {
      getMonthlyTrends: getMonthlyTrends,
      getCategoryBreakdown: getCategoryBreakdown
    };
    return service;
    function getMonthlyTrends() {
      return $http.get('/api/analytics/trends')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API error:', error);
          return $q.reject(error);
        });
    }
    function getCategoryBreakdown() {
      return $http.get('/api/analytics/categories')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API error:', error);
          return $q.reject(error);
        });
    }
  }
})();
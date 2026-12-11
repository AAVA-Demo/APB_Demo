(function() {
  'use strict';
  angular.module('creditCardApp').factory('AnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = {};
    service.getCategorySpending = function(userId, startDate, endDate) {
      var params = { userId: userId };
      if (startDate) params.from = startDate;
      if (endDate) params.to = endDate;
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.analytics + '/category-spending', {
        params: params
      }).then(function(response) {
        return response.data;
      });
    };
    service.getMonthlyTrends = function(userId, startDate, endDate) {
      var params = { userId: userId };
      if (startDate) params.from = startDate;
      if (endDate) params.to = endDate;
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.analytics + '/monthly-trends', {
        params: params
      }).then(function(response) {
        return response.data;
      });
    };
    return service;
  }]);
})();
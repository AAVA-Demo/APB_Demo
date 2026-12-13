(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .service('AnalyticsService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      var self = this;
      self.getMonthlyTrends = function(startDate, endDate) {
        var params = {};
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.analyticsMonthly, {
          params: params,
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching monthly trends:', error);
          return $q.reject(error);
        });
      };
      self.getCardWiseSpend = function(startDate, endDate) {
        var params = {};
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.analyticsByCard, {
          params: params,
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching card-wise spend:', error);
          return $q.reject(error);
        });
      };
      self.getCategoryWiseSpend = function(startDate, endDate) {
        var params = {};
        if (startDate) params.startDate = startDate;
        if (endDate) params.endDate = endDate;
        return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.analyticsByCategory, {
          params: params,
          timeout: API_CONFIG.timeout
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('Error fetching category-wise spend:', error);
          return $q.reject(error);
        });
      };
    }]);
})();
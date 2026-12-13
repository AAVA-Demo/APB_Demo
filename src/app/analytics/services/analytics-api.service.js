(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('AnalyticsAPIService', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api/analytics';
      this.getCategorySpending = function(filters) {
        return $http.get(BASE_URL + '/category-spending', { params: filters })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.getMonthlyTrends = function(filters) {
        return $http.get(BASE_URL + '/monthly-trends', { params: filters })
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();
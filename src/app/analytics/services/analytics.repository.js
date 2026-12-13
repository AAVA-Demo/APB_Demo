(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .factory('AnalyticsRepository', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var API_BASE = '/api/users';
      
      return {
        fetchTransactions: function(startDate, endDate) {
          var userId = AuthService.getUserId();
          var params = {
            from: startDate.toISOString(),
            to: endDate.toISOString()
          };
          
          return $http.get(API_BASE + '/' + userId + '/transactions', { params: params })
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Analytics API error:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('DashboardRepository', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var API_BASE = '/api/users';
      
      return {
        fetchAggregatedData: function() {
          var userId = AuthService.getUserId();
          return $http.get(API_BASE + '/' + userId + '/dashboard')
            .then(function(response) {
              return response.data;
            })
            .catch(function(error) {
              console.error('Dashboard API error:', error);
              return $q.reject(error);
            });
        }
      };
    }]);
})();
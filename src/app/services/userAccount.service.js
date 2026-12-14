(function() {
  'use strict';
  angular.module('creditDashboardApp')
    .service('UserAccountService', ['$http', '$q', function($http, $q) {
      var service = this;
      var baseUrl = '/api/users';
      service.getUserCards = function(userId) {
        return $http.get(baseUrl + '/' + userId + '/cards')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching user cards:', error);
            return $q.reject(error);
          });
      };
      service.getCurrentUser = function() {
        return $http.get(baseUrl + '/current')
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('Error fetching current user:', error);
            return $q.reject(error);
          });
      };
    }]);
})();
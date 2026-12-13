(function() {
  'use strict';
  angular.module('creditCardApp').service('UserAccountService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
    var service = this;
    service.getCurrentUser = function() {
      return $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.user + '/current')
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('Error fetching user:', error);
          return $q.reject(error);
        });
    };
  }]);
})();
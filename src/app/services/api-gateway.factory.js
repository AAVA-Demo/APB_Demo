(function() {
  'use strict';
  angular.module('creditCardApp').factory('ApiGatewayFactory', ['$http', 'AuthService', function($http, AuthService) {
    var baseUrl = 'https://api.creditcard.mock/v1';
    $http.defaults.headers.common['Authorization'] = 'Bearer ' + AuthService.getToken();
    return {
      get: function(endpoint) {
        return $http.get(baseUrl + endpoint);
      },
      post: function(endpoint, data) {
        return $http.post(baseUrl + endpoint, data);
      },
      put: function(endpoint, data) {
        return $http.put(baseUrl + endpoint, data);
      },
      delete: function(endpoint) {
        return $http.delete(baseUrl + endpoint);
      }
    };
  }]);
})();
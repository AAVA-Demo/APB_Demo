(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiService', ApiService);
  ApiService.$inject = ['$http', '$q', 'AuthenticationService'];
  function ApiService($http, $q, AuthenticationService) {
    var baseUrl = '/api';
    this.get = function(endpoint) {
      var token = AuthenticationService.getToken();
      var config = {
        headers: {'Authorization': 'Bearer ' + token}
      };
      return $http.get(baseUrl + endpoint, config)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API Error:', error);
          return $q.reject(error);
        });
    };
    this.post = function(endpoint, data) {
      var token = AuthenticationService.getToken();
      var config = {
        headers: {'Authorization': 'Bearer ' + token}
      };
      return $http.post(baseUrl + endpoint, data, config)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API Error:', error);
          return $q.reject(error);
        });
    };
  }
})();
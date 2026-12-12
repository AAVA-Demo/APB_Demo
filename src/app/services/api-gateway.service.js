(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiGatewayService', ApiGatewayService);
  ApiGatewayService.$inject = ['$http', '$q'];
  function ApiGatewayService($http, $q) {
    var baseUrl = '/api';
    this.get = function(endpoint) {
      return $http.get(baseUrl + endpoint)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API GET Error:', error);
          return $q.reject(error);
        });
    };
    this.post = function(endpoint, data) {
      return $http.post(baseUrl + endpoint, data)
        .then(function(response) {
          return response.data;
        })
        .catch(function(error) {
          console.error('API POST Error:', error);
          return $q.reject(error);
        });
    };
  }
})();
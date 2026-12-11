(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiGatewayService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      var baseUrl = '/api';
      self.get = function(endpoint, params) {
        var config = {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() },
          params: params || {}
        };
        return $http.get(baseUrl + endpoint, config)
          .then(function(response) { return response.data; })
          .catch(function(error) { return $q.reject(error); });
      };
      self.post = function(endpoint, data) {
        var config = {
          headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
        };
        return $http.post(baseUrl + endpoint, data, config)
          .then(function(response) { return response.data; })
          .catch(function(error) { return $q.reject(error); });
      };
    }]);
})();
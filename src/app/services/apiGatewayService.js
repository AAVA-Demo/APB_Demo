(function() {
  'use strict';
  angular.module('creditCardApp').factory('apiGatewayService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var baseUrl = 'https://api.creditcard.demo';
    function makeRequest(method, endpoint, data) {
      var config = {
        method: method,
        url: baseUrl + endpoint,
        headers: {
          'Authorization': 'Bearer ' + authService.getToken(),
          'Content-Type': 'application/json'
        }
      };
      if (data) config.data = data;
      return $http(config).then(function(response) {
        return response.data;
      }).catch(function(error) {
        return $q.reject(error);
      });
    }
    return {
      get: function(endpoint) {
        return makeRequest('GET', endpoint);
      },
      post: function(endpoint, data) {
        return makeRequest('POST', endpoint, data);
      }
    };
  }]);
})();
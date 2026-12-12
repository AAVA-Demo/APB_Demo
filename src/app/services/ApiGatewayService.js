(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiGatewayService', ['$http', '$q', function($http, $q) {
      var baseUrl = 'https://api.creditcard.demo/v1';
      this.getBaseUrl = function() { return baseUrl; };
      this.get = function(endpoint) {
        return $http.get(baseUrl + endpoint, {
          headers: { 'Authorization': 'Bearer mock-token-12345' }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('API Error:', error);
          return $q.reject(error);
        });
      };
      this.post = function(endpoint, data) {
        return $http.post(baseUrl + endpoint, data, {
          headers: { 'Authorization': 'Bearer mock-token-12345' }
        }).then(function(response) {
          return response.data;
        }).catch(function(error) {
          console.error('API Error:', error);
          return $q.reject(error);
        });
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push(['$q', function($q) {
        return {
          request: function(config) {
            if (config.url.indexOf('api.creditcard.demo') !== -1) {
              config.headers = config.headers || {};
              config.headers['X-Request-ID'] = 'req-' + Date.now();
            }
            return config;
          },
          responseError: function(rejection) {
            if (rejection.status === 401) {
              console.error('Unauthorized access');
            } else if (rejection.status === 500) {
              console.error('Server error');
            }
            return $q.reject(rejection);
          }
        };
      }]);
    }]);
})();
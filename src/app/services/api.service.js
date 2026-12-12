(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiService', ['$http', '$q', function($http, $q) {
      const BASE_URL = 'https://api.creditcard.demo';
      this.get = function(endpoint) {
        return $http.get(BASE_URL + endpoint)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('API GET Error:', error);
            return $q.reject(error);
          });
      };
      this.post = function(endpoint, data) {
        return $http.post(BASE_URL + endpoint, data)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            console.error('API POST Error:', error);
            return $q.reject(error);
          });
      };
    }])
    .factory('httpInterceptor', ['$q', '$window', function($q, $window) {
      return {
        request: function(config) {
          const token = $window.sessionStorage.getItem('authToken');
          if (token) {
            config.headers.Authorization = 'Bearer ' + token;
          }
          return config;
        },
        responseError: function(rejection) {
          if (rejection.status === 401) {
            $window.location.href = '/login';
          }
          return $q.reject(rejection);
        }
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push('httpInterceptor');
    }]);
})();
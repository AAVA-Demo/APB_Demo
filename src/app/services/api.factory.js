(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiFactory', ['$http', '$window', '$q', function($http, $window, $q) {
      const API_BASE_URL = 'https://api.example.com';
      
      function getAuthToken() {
        return $window.localStorage.getItem('authToken') || '';
      }
      
      function request(method, endpoint, data, params) {
        const config = {
          method: method,
          url: API_BASE_URL + endpoint,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': 'Bearer ' + getAuthToken()
          }
        };
        if (data) config.data = data;
        if (params) config.params = params;
        
        return $http(config)
          .then(response => response.data)
          .catch(error => {
            console.error('API Error:', error);
            return $q.reject(error);
          });
      }
      
      return {
        get: (endpoint, params) => request('GET', endpoint, null, params),
        post: (endpoint, data) => request('POST', endpoint, data, null),
        put: (endpoint, data) => request('PUT', endpoint, data, null),
        delete: (endpoint) => request('DELETE', endpoint, null, null)
      };
    }])
    .config(['$httpProvider', function($httpProvider) {
      $httpProvider.interceptors.push(['$q', '$window', function($q, $window) {
        return {
          responseError: function(rejection) {
            if (rejection.status === 401) {
              $window.location.href = '/login';
            }
            return $q.reject(rejection);
          }
        };
      }]);
    }]);
})();
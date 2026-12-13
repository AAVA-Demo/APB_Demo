(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      const baseUrl = 'https://api.creditcard.demo';
      const factory = {
        get: function(endpoint, params) {
          return $http({
            method: 'GET',
            url: baseUrl + endpoint,
            params: params,
            headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
          }).then(response => response.data)
            .catch(error => {
              console.error('API Error:', error);
              return $q.reject(error);
            });
        },
        post: function(endpoint, data) {
          return $http({
            method: 'POST',
            url: baseUrl + endpoint,
            data: data,
            headers: { 'Authorization': 'Bearer ' + AuthService.getToken() }
          }).then(response => response.data)
            .catch(error => {
              console.error('API Error:', error);
              return $q.reject(error);
            });
        }
      };
      return factory;
    }]);
})();
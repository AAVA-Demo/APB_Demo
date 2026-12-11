(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiFactory', ['$http', '$resource', function($http, $resource) {
      const baseUrl = '/api';
      return {
        get: function(endpoint, params) {
          return $http.get(baseUrl + endpoint, { params: params });
        },
        post: function(endpoint, data) {
          return $http.post(baseUrl + endpoint, data);
        },
        resource: function(endpoint, paramDefaults, actions) {
          return $resource(baseUrl + endpoint, paramDefaults, actions);
        }
      };
    }]);
})();
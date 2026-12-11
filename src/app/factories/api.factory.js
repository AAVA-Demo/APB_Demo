(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('ApiFactory', ['$http', '$q', function($http, $q) {
      var baseUrl = 'https://api.creditcard.demo';
      function request(method, endpoint, data, config) {
        var deferred = $q.defer();
        var requestConfig = angular.extend({}, config, {
          method: method,
          url: baseUrl + endpoint,
          headers: {
            'Authorization': 'Bearer ' + (localStorage.getItem('authToken') || ''),
            'Content-Type': 'application/json'
          }
        });
        if (data) {
          requestConfig.data = data;
        }
        $http(requestConfig)
          .then(function(response) {
            deferred.resolve(response.data);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      }
      return {
        get: function(endpoint, config) {
          return request('GET', endpoint, null, config);
        },
        post: function(endpoint, data, config) {
          return request('POST', endpoint, data, config);
        },
        put: function(endpoint, data, config) {
          return request('PUT', endpoint, data, config);
        },
        delete: function(endpoint, config) {
          return request('DELETE', endpoint, null, config);
        }
      };
    }]);
})();
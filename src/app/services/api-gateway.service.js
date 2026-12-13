(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('APIGatewayService', ['$http', '$q', function($http, $q) {
      const BASE_URL = '/api';
      const cache = {};
      const CACHE_TTL = 30000;
      this.get = function(endpoint, config) {
        const cacheKey = endpoint + JSON.stringify(config || {});
        const cached = cache[cacheKey];
        if (cached && (Date.now() - cached.timestamp < CACHE_TTL)) {
          return $q.resolve(cached.data);
        }
        return $http.get(BASE_URL + endpoint, config)
          .then(function(response) {
            cache[cacheKey] = { data: response.data, timestamp: Date.now() };
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.post = function(endpoint, data, config) {
        return $http.post(BASE_URL + endpoint, data, config)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.put = function(endpoint, data, config) {
        return $http.put(BASE_URL + endpoint, data, config)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
      this.delete = function(endpoint, config) {
        return $http.delete(BASE_URL + endpoint, config)
          .then(function(response) {
            return response.data;
          })
          .catch(function(error) {
            return $q.reject(error);
          });
      };
    }]);
})();
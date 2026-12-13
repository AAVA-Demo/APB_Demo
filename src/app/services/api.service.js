(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('ApiService', ['$http', '$q', 'API_CONFIG', function($http, $q, API_CONFIG) {
      const self = this;
      self.get = function(endpoint, params) {
        const deferred = $q.defer();
        $http({
          method: 'GET',
          url: API_CONFIG.baseUrl + endpoint,
          params: params || {},
          headers: {'Authorization': 'Bearer ' + (sessionStorage.getItem('authToken') || '')}
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.post = function(endpoint, data) {
        const deferred = $q.defer();
        $http({
          method: 'POST',
          url: API_CONFIG.baseUrl + endpoint,
          data: data,
          headers: {'Authorization': 'Bearer ' + (sessionStorage.getItem('authToken') || '')}
        }).then(function(response) {
          deferred.resolve(response.data);
        }, function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
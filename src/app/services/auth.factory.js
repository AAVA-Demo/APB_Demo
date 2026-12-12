(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('AuthFactory', ['$http', '$window', '$q', 'API_CONFIG', function($http, $window, $q, API_CONFIG) {
      return {
        validateSession: function() {
          var deferred = $q.defer();
          var token = $window.sessionStorage.getItem('authToken');
          if (!token) {
            deferred.reject('No token found');
            return deferred.promise;
          }
          $http.get(API_CONFIG.baseUrl + API_CONFIG.endpoints.authValidate)
            .then(function(response) {
              deferred.resolve(response.data);
            })
            .catch(function(error) {
              deferred.reject(error);
            });
          return deferred.promise;
        },
        getToken: function() {
          return $window.sessionStorage.getItem('authToken');
        },
        setToken: function(token) {
          $window.sessionStorage.setItem('authToken', token);
        },
        clearToken: function() {
          $window.sessionStorage.removeItem('authToken');
        }
      };
    }]);
})();
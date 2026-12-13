(function() {
  'use strict';
  angular.module('creditCardApp').factory('AuthFactory', ['$window', '$q', function($window, $q) {
    var factory = {};
    factory.validateUser = function() {
      var deferred = $q.defer();
      var token = $window.localStorage.getItem('authToken');
      if (token) {
        deferred.resolve({valid: true, token: token});
      } else {
        $window.localStorage.setItem('authToken', 'mock-token-' + Date.now());
        deferred.resolve({valid: true, token: $window.localStorage.getItem('authToken')});
      }
      return deferred.promise;
    };
    factory.getToken = function() {
      return $window.localStorage.getItem('authToken');
    };
    return factory;
  }]);
})();
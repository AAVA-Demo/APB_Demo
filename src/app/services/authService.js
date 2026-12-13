(function() {
  'use strict';
  angular.module('creditCardApp').factory('authService', ['$http', '$window', '$q', function($http, $window, $q) {
    var token = $window.localStorage.getItem('authToken') || 'mock-jwt-token-12345';
    return {
      getToken: function() {
        return token;
      },
      isAuthenticated: function() {
        return !!token;
      },
      verifyCardOwnership: function(cardId) {
        var deferred = $q.defer();
        if (this.isAuthenticated()) {
          deferred.resolve(true);
        } else {
          deferred.reject('Unauthorized');
        }
        return deferred.promise;
      }
    };
  }]);
})();
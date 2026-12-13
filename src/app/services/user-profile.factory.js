(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileFactory', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var factory = {};
      
      factory.getUserProfile = function() {
        var deferred = $q.defer();
        var mockProfile = {
          userId: AuthService.getUserId(),
          name: 'John Doe',
          email: 'john.doe@example.com',
          cardIds: ['card1', 'card2', 'card3']
        };
        setTimeout(function() {
          deferred.resolve(mockProfile);
        }, 200);
        return deferred.promise;
      };
      
      return factory;
    }]);
})();
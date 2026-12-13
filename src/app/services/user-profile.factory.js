(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileFactory', ['$http', '$q', function($http, $q) {
      var mockProfile = {
        userId: 'U001',
        userName: 'John Doe',
        registeredCards: ['C001', 'C002', 'C003']
      };
      return {
        getUserProfile: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockProfile));
          }, 200);
          return deferred.promise;
        }
      };
    }]);
})();
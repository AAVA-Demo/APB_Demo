(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('UserProfileService', ['$http', '$q', function($http, $q) {
      var mockProfile = {userId: 'U001', name: 'John Doe', email: 'john.doe@example.com'};
      return {
        getUserProfile: function() {
          var deferred = $q.defer();
          setTimeout(function() {
            deferred.resolve(angular.copy(mockProfile));
          }, 150);
          return deferred.promise;
        }
      };
    }]);
})();
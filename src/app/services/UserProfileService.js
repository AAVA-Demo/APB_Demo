(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileService', ['$http', '$q', function($http, $q) {
    return {
      getUserProfile: function() {
        var deferred = $q.defer();
        $http.get('/api/user/profile')
          .then(function(response) {
            deferred.resolve(response.data);
          }, function(error) {
            var mockProfile = {
              userId: 'user-001',
              userName: 'John Doe',
              cardIds: ['card-001', 'card-002', 'card-003']
            };
            deferred.resolve(mockProfile);
          });
        return deferred.promise;
      }
    };
  }]);
})();
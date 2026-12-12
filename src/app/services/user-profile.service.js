(function() {
  'use strict';
  angular.module('creditCardApp').service('UserProfileService', ['$http', '$q', function($http, $q) {
    this.getUserProfile = function() {
      const deferred = $q.defer();
      $http.get('/api/user/profile').then(function(response) {
        deferred.resolve(response.data);
      }, function(error) {
        const mockProfile = {
          userId: 'user-001',
          cardIds: ['card-001', 'card-002', 'card-003']
        };
        deferred.resolve(mockProfile);
      });
      return deferred.promise;
    };
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('UserProfileService', ['$http', '$q', 'AuthService', 'API_CONFIG', function($http, $q, AuthService, API_CONFIG) {
      this.getUserProfile = function() {
        const deferred = $q.defer();
        const mockProfile = {
          userId: AuthService.getUserId(),
          name: 'John Doe',
          email: 'john.doe@example.com',
          phone: '+91-9876543210'
        };
        setTimeout(function() {
          deferred.resolve(mockProfile);
        }, 100);
        return deferred.promise;
      };
    }]);
})();
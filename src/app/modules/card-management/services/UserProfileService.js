(function() {
  'use strict';
  angular.module('cardManagement')
    .service('UserProfileService', ['$http', '$q', 'AuthService', function($http, $q, AuthService) {
      var self = this;
      var mockProfile = {
        userId: 'USER001',
        userName: 'John Doe',
        email: 'john.doe@example.com',
        associatedCardIds: ['CC001', 'CC002', 'CC003']
      };
      self.getUserProfile = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockProfile));
        }, 300);
        return deferred.promise;
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', UserProfileService);
  UserProfileService.$inject = ['$http', '$q', 'API_CONFIG', 'AuthService'];
  function UserProfileService($http, $q, API_CONFIG, AuthService) {
    var mockProfile = {
      userId: 'U001',
      userName: 'John Doe',
      email: 'john.doe@example.com',
      cardIds: ['CC001', 'CC002', 'CC003']
    };
    this.getUserProfile = function() {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(mockProfile);
      }, 200);
      return deferred.promise;
    };
  }
})();
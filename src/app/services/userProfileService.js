(function() {
  'use strict';
  angular.module('creditCardApp').service('userProfileService', ['$http', '$q', 'authService', function($http, $q, authService) {
    var self = this;
    var mockProfile = {
      userId: 'U001',
      userName: 'John Doe',
      email: 'john.doe@example.com',
      cardIds: ['C001', 'C002', 'C003']
    };
    self.getUserProfile = function() {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(angular.copy(mockProfile));
      }, 200);
      return deferred.promise;
    };
  }]);
})();
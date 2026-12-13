(function() {
  'use strict';
  angular.module('creditCardApp').service('userProfileService', ['$http', '$q', function($http, $q) {
    var self = this;
    var mockProfile = {
      userId: 'user123',
      name: 'John Doe',
      email: 'john.doe@example.com'
    };
    self.getUserProfile = function(userId) {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(angular.copy(mockProfile));
      }, 200);
      return deferred.promise;
    };
  }]);
  userProfileService.$inject = ['$http', '$q'];
})();
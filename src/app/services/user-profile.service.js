(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      var self = this;
      self.getUserId = function() {
        return 'USER001';
      };
      self.getUserProfile = function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve({userId: 'USER001', name: 'John Doe', email: 'john@example.com'});
        }, 200);
        return deferred.promise;
      };
    }]);
})();
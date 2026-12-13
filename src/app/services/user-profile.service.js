(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', function($http, $q) {
      var self = this;
      var mockUserCards = ['card-001', 'card-002', 'card-003'];
      self.getUserCards = function(userId) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockUserCards));
        }, 300);
        return deferred.promise;
      };
      self.getUserProfile = function(userId) {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve({userId: userId || 'user-001', name: 'John Doe', email: 'john@example.com'});
        }, 300);
        return deferred.promise;
      };
    }]);
})();
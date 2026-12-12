(function() {
  'use strict';
  angular.module('cardManagementModule').service('UserProfileService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.getUserCards = function(userId) {
      var deferred = $q.defer();
      setTimeout(function() {
        deferred.resolve(['card1', 'card2', 'card3']);
      }, 300);
      return deferred.promise;
    };
  }]);
})();
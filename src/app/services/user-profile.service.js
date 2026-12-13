(function() {
  'use strict';
  angular.module('creditCardApp').service('UserProfileService', ['$http', '$q', function($http, $q) {
    var self = this;
    self.getUserCards = function(userId) {
      var deferred = $q.defer();
      var mockCardIds = ['card001', 'card002', 'card003', 'card004'];
      deferred.resolve(mockCardIds);
      return deferred.promise;
    };
  }]);
})();
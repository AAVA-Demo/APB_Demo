(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('UserProfileService', ['$http', '$q', 'API_ENDPOINTS', function($http, $q, API_ENDPOINTS) {
      var self = this;
      self.getUserCards = function(userId) {
        var deferred = $q.defer();
        var mockCardIds = ['card1', 'card2', 'card3'];
        deferred.resolve(mockCardIds);
        return deferred.promise;
      };
    }]);
})();
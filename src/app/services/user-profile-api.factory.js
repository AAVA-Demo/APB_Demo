(function() {
  'use strict';
  angular.module('creditCardApp').factory('UserProfileAPI', ['$http', '$q', function($http, $q) {
    var mockUserProfile = {
      userId: 'user123',
      cards: ['card1', 'card2', 'card3'],
      totalCards: 3
    };
    return {
      getUserProfile: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockUserProfile));
        }, 300);
        return deferred.promise;
      },
      getUserCards: function() {
        var deferred = $q.defer();
        setTimeout(function() {
          deferred.resolve(angular.copy(mockUserProfile.cards));
        }, 300);
        return deferred.promise;
      }
    };
  }]);
})();
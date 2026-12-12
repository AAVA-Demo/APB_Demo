(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('userProfileService', ['$http', '$q', function($http, $q) {
      var self = this;
      var userProfile = null;
      self.getUserProfile = function() {
        var deferred = $q.defer();
        if (userProfile) {
          deferred.resolve(userProfile);
        } else {
          userProfile = {
            userId: 'user123',
            cards: ['card001', 'card002', 'card003'],
            selectedCardId: null,
            preferences: {}
          };
          deferred.resolve(userProfile);
        }
        return deferred.promise;
      };
      self.updateSelectedCard = function(cardId) {
        var deferred = $q.defer();
        if (userProfile) {
          userProfile.selectedCardId = cardId;
          deferred.resolve(userProfile);
        } else {
          deferred.reject('User profile not loaded');
        }
        return deferred.promise;
      };
    }]);
})();
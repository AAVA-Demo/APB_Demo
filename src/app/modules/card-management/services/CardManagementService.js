(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardManagementService', ['UserProfileService', 'CreditCardDataService', '$q', function(UserProfileService, CreditCardDataService, $q) {
      var self = this;
      self.loadUserCards = function() {
        var deferred = $q.defer();
        UserProfileService.getUserProfile()
          .then(function(profile) {
            return CreditCardDataService.fetchCardsByIds(profile.associatedCardIds);
          })
          .then(function(cards) {
            deferred.resolve(cards);
          })
          .catch(function(error) {
            deferred.reject(error);
          });
        return deferred.promise;
      };
    }]);
})();
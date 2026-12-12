(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardManagementService', ['$q', 'CardInfoService', 'UserProfileService', function($q, CardInfoService, UserProfileService) {
      let cachedCards = null;
      this.loadAllCards = function(userId) {
        const deferred = $q.defer();
        UserProfileService.getUserProfile()
          .then(function(profile) {
            return CardInfoService.fetchCards(userId);
          })
          .then(function(cards) {
            cachedCards = cards;
            deferred.resolve(cards);
          })
          .catch(function(err) {
            deferred.reject(err);
          });
        return deferred.promise;
      };
      this.selectCard = function(cardId) {
        const deferred = $q.defer();
        $q.all([
          CardInfoService.fetchCardDetails(cardId),
          CardInfoService.fetchCardSpend(cardId)
        ])
          .then(function(results) {
            const cardDetails = results[0];
            const cardSpend = results[1];
            const combinedData = angular.extend({}, cardDetails, { spendSummary: cardSpend });
            deferred.resolve(combinedData);
          })
          .catch(function(err) {
            deferred.reject(err);
          });
        return deferred.promise;
      };
    }]);
})();
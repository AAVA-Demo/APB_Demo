(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CreditCardDataFactory', 'UserProfileService', 'TransactionService', '$q', '$cacheFactory', function(CreditCardDataFactory, UserProfileService, TransactionService, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('cardManagementCache');
      self.getAllCards = function() {
        const cachedData = cache.get('allCards');
        if (cachedData) {
          return $q.resolve(cachedData);
        }
        return UserProfileService.getUserCardAssociations().then(function(cardIds) {
          return $q.all({
            cardDetails: CreditCardDataFactory.fetchCardDetails(cardIds),
            spendMetrics: TransactionService.getCardSpendMetrics(cardIds)
          }).then(function(results) {
            const consolidatedCards = results.cardDetails.map(function(card, index) {
              return angular.extend({}, card, results.spendMetrics[index]);
            });
            cache.put('allCards', consolidatedCards);
            return consolidatedCards;
          });
        });
      };
    }]);
})();
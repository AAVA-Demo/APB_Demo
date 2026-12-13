(function() {
  'use strict';
  angular.module('app.transactions')
    .service('CreditCardService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
      var self = this;
      self.getCardMetadata = function(cardIds) {
        var deferred = $q.defer();
        var mockCardMetadata = [
          { cardId: 'card-001', cardName: 'Platinum Rewards', cardType: 'Visa' },
          { cardId: 'card-002', cardName: 'Gold Cashback', cardType: 'MasterCard' },
          { cardId: 'card-003', cardName: 'Travel Elite', cardType: 'Amex' }
        ];
        var filteredMetadata = _.filter(mockCardMetadata, function(card) {
          return cardIds.indexOf(card.cardId) !== -1;
        });
        deferred.resolve(filteredMetadata);
        return deferred.promise;
      };
    }]);
})();
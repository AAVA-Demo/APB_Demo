(function() {
  'use strict';
  angular.module('app.analytics')
    .service('CreditCardService', ['$http', '$q', 'API_BASE_URL', function($http, $q, API_BASE_URL) {
      var self = this;
      self.getCardMetadata = function() {
        var deferred = $q.defer();
        var mockCardMetadata = [
          { cardId: 'card-001', cardName: 'Platinum Rewards', cardType: 'Visa' },
          { cardId: 'card-002', cardName: 'Gold Cashback', cardType: 'MasterCard' },
          { cardId: 'card-003', cardName: 'Travel Elite', cardType: 'Amex' }
        ];
        deferred.resolve(mockCardMetadata);
        return deferred.promise;
      };
    }]);
})();
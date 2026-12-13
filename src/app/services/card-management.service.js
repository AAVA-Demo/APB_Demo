(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['CreditCardDataFactory', 'AuthFactory', '$q', function(CreditCardDataFactory, AuthFactory, $q) {
      this.getAllUserCards = function() {
        const token = AuthFactory.getUserToken();
        if (!token) {
          return $q.reject('No authentication token');
        }
        return CreditCardDataFactory.getAllCards();
      };
      this.getCardDetails = function(cardId) {
        return CreditCardDataFactory.getCardById(cardId);
      };
    }]);
})();
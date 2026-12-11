(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardService', ['ApiFactory', '$q', function(ApiFactory, $q) {
      var self = this;
      self.getAllCards = function() {
        return ApiFactory.get('/api/cards');
      };
      self.getCardDetails = function(cardId) {
        return ApiFactory.get('/api/cards/' + cardId);
      };
    }]);
})();
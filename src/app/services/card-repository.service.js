(function() {
  'use strict';
  angular.module('creditCardApp').service('CardRepositoryService', ['$http', '$q', 'AuthService', 'CreditCardDataService', function($http, $q, AuthService, CreditCardDataService) {
    var self = this;
    self.getUserCards = function() {
      var deferred = $q.defer();
      AuthService.validateUser().then(function() {
        return CreditCardDataService.getAllCards();
      }).then(function(cards) {
        var userId = AuthService.getUserId();
        var validatedCards = cards.filter(function(card) {
          return card.cardHolderName === 'John Doe';
        });
        deferred.resolve(validatedCards);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
    self.getCardDetails = function(cardId) {
      var deferred = $q.defer();
      CreditCardDataService.getCardById(cardId).then(function(card) {
        deferred.resolve(card);
      }).catch(function(error) {
        deferred.reject(error);
      });
      return deferred.promise;
    };
  }]);
})();
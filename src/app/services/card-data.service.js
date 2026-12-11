(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', ['$q', 'CreditCardDataFactory', 'AuthService', function($q, CreditCardDataFactory, AuthService) {
      var self = this;
      self.getAllUserCards = function() {
        var deferred = $q.defer();
        AuthService.validateAuthentication().then(function() {
          var userId = AuthService.getUserId();
          CreditCardDataFactory.fetchUserCards(userId).then(function(cards) {
            angular.forEach(cards, function(card) {
              if (card.creditLimit > 0) {
                card.utilizationRate = (card.currentBalance / card.creditLimit * 100).toFixed(2);
              } else {
                card.utilizationRate = 0;
              }
            });
            deferred.resolve(cards);
          }).catch(function(error) {
            deferred.reject(error);
          });
        }).catch(function(error) {
          toastr.error('Authentication required');
          deferred.reject(error);
        });
        return deferred.promise;
      };
      self.getCardDetails = function(cardId) {
        var deferred = $q.defer();
        self.getAllUserCards().then(function(cards) {
          var card = cards.find(function(c) { return c.cardId === cardId; });
          if (card) {
            deferred.resolve(card);
          } else {
            deferred.reject('Card not found');
          }
        }).catch(function(error) {
          deferred.reject(error);
        });
        return deferred.promise;
      };
    }]);
})();
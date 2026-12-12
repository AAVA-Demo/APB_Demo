(function() {
  'use strict';
  angular.module('cardManagementModule')
    .service('CardManagementService', ['CardRepositoryFactory', 'CreditCardAPIService', '$q', CardManagementService]);
  function CardManagementService(CardRepositoryFactory, CreditCardAPIService, $q) {
    var service = {
      getAllCards: getAllCards
    };
    return service;
    function getAllCards() {
      var cached = CardRepositoryFactory.getCachedCards();
      if (cached && cached.length > 0) {
        return $q.resolve(cached);
      }
      return CreditCardAPIService.getAllCreditCards()
        .then(function(cards) {
          CardRepositoryFactory.cacheCards(cards);
          return cards;
        })
        .catch(function(error) {
          console.error('Card Management Service Error:', error);
          return $q.reject(error);
        });
    }
  }
})();
(function() {
  'use strict';
  angular.module('creditCardApp').service('CardManagementService', ['CardRepositoryFactory', '$q', CardManagementService]);
  function CardManagementService(CardRepositoryFactory, $q) {
    var vm = this;
    vm.processCards = function(cards) {
      return cards.map(function(card) {
        card.utilizationRate = card.creditLimit > 0 ? ((card.balance / card.creditLimit) * 100).toFixed(2) : 0;
        return card;
      });
    };
    vm.getCardsByUser = function(userId) {
      return CardRepositoryFactory.getCards(userId).then(function(cards) {
        return vm.processCards(cards);
      });
    };
  }
})();
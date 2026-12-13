(function() {
  'use strict';
  angular.module('creditCardApp.cards').controller('CardManagementController', ['CardSelectionService', 'CardDetailsService', 'CreditCardDataFactory', function(CardSelectionService, CardDetailsService, CreditCardDataFactory) {
    const vm = this;
    vm.activeCardId = null;
    vm.manageCard = function(cardId, action) {
      if (action === 'select') {
        CardSelectionService.setActiveCard(cardId);
      }
    };
  }]);
})();
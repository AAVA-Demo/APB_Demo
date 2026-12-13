(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardListController', ['CardService', '$location', function(CardService, $location) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      
      CardService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
      
      vm.viewCardDetails = function(cardId) {
        $location.path('/cards/' + cardId);
      };
    }]);
})();
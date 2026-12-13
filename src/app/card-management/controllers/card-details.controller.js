(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardDetailsController', ['CardService', '$routeParams', '$location', function(CardService, $routeParams, $location) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.card = null;
      
      var cardId = $routeParams.cardId;
      
      CardService.getCardById(cardId)
        .then(function(card) {
          vm.card = card;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
        });
      
      vm.goBack = function() {
        $location.path('/cards');
      };
    }]);
})();
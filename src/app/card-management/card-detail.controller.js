(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardDetailController', ['$scope', '$routeParams', 'CardManagementService', function($scope, $routeParams, CardManagementService) {
      var vm = this;
      vm.card = null;
      vm.loading = true;
      vm.error = null;
      var cardId = $routeParams.cardId;
      CardManagementService.getCardById(cardId).then(function(card) {
        if (card) {
          vm.card = card;
        } else {
          vm.error = 'Card not found';
        }
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load card details';
        vm.loading = false;
      });
    }]);
})();
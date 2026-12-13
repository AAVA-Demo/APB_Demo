(function() {
  'use strict';
  angular.module('app.cardManagement')
    .controller('CardDetailsController', ['CardManagementService', '$routeParams', '$scope', function(CardManagementService, $routeParams, $scope) {
      var vm = this;
      vm.card = null;
      vm.spendingSummary = null;
      vm.loading = true;
      vm.error = null;
      var cardId = $routeParams.cardId;
      vm.loadCardDetails = function() {
        vm.loading = true;
        CardManagementService.getCardDetails(cardId)
          .then(function(card) {
            vm.card = card;
            return CardManagementService.getCardSpendingSummary(cardId);
          })
          .then(function(summary) {
            vm.spendingSummary = summary;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details';
            vm.loading = false;
          });
      };
      vm.loadCardDetails();
    }]);
})();
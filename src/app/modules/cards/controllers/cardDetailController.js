(function() {
  'use strict';
  angular.module('cards.module')
    .controller('cardDetailController', ['cardManagementService', '$routeParams', '$scope', function(cardManagementService, $routeParams, $scope) {
      const vm = this;
      vm.card = {};
      vm.loading = true;
      vm.cardId = $routeParams.cardId;
      vm.loadCardDetails = () => {
        vm.loading = true;
        cardManagementService.getCardDetails(vm.cardId).then(card => {
          vm.card = card;
          vm.loading = false;
          $scope.$apply();
        }).catch(err => {
          console.error('Error loading card details:', err);
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.loadCardDetails();
    }]);
})();
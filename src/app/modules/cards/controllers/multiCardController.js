(function() {
  'use strict';
  angular.module('cards.module')
    .controller('multiCardController', ['cardManagementService', 'authService', '$scope', '$location', function(cardManagementService, authService, $scope, $location) {
      const vm = this;
      vm.portfolio = {};
      vm.loading = true;
      vm.selectedCardId = null;
      vm.loadCards = () => {
        vm.loading = true;
        const userId = authService.getUserId();
        cardManagementService.getAllCards(userId).then(portfolio => {
          vm.portfolio = portfolio;
          vm.loading = false;
          $scope.$apply();
        }).catch(err => {
          console.error('Error loading cards:', err);
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.selectCard = (cardId) => {
        vm.selectedCardId = cardId;
        $location.path('/cards/' + cardId);
      };
      vm.loadCards();
    }]);
})();
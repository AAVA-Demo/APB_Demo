(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardPortfolioController', ['CardManagementService', '$scope', '$location', '$routeParams', 'NotificationService', function(CardManagementService, $scope, $location, $routeParams, NotificationService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.filterText = '';
    vm.selectCard = function(cardId) {
      $location.path('/portfolio/' + cardId);
    };
    vm.backToPortfolio = function() {
      $location.path('/portfolio');
    };
    if ($routeParams.cardId) {
      CardManagementService.getCardDetail($routeParams.cardId).then(function(card) {
        vm.selectedCard = card;
        vm.loading = false;
      }).catch(function(error) {
        NotificationService.showError('Failed to load card details');
        vm.loading = false;
      });
    } else {
      CardManagementService.getCardPortfolio().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        NotificationService.showError('Failed to load card portfolio');
        vm.loading = false;
      });
    }
  }]);
})();
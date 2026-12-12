(function() {
  'use strict';
  angular.module('creditCardApp.cards').controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardRepositoryService', 'CardAggregatorService', 'KpiIntegrationService', function($scope, $routeParams, $location, CardRepositoryService, CardAggregatorService, KpiIntegrationService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardSummary = null;
    vm.loading = true;
    vm.error = null;
    vm.searchQuery = '';
    const init = () => {
      loadCards();
    };
    const loadCards = () => {
      vm.loading = true;
      CardRepositoryService.getAllCards().then(cards => {
        vm.cards = CardAggregatorService.aggregateCardData(cards);
        vm.cardSummary = KpiIntegrationService.calculateAggregatedKpis(cards);
        if ($routeParams.cardId) {
          vm.selectedCard = vm.cards.find(c => c.cardId === $routeParams.cardId);
        }
        vm.loading = false;
        $scope.$apply();
      }, error => {
        vm.error = 'Failed to load card data';
        vm.loading = false;
      });
    };
    vm.selectCard = (card) => {
      $location.path('/cards/' + card.cardId);
    };
    vm.backToList = () => {
      $location.path('/cards');
    };
    vm.filterCards = () => {
      if (!vm.searchQuery) return vm.cards;
      return vm.cards.filter(card => 
        card.cardNumber.includes(vm.searchQuery) || 
        card.cardType.toLowerCase().includes(vm.searchQuery.toLowerCase()) ||
        card.issuer.toLowerCase().includes(vm.searchQuery.toLowerCase())
      );
    };
    init();
  }]);
})();
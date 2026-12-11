angular.module('app.cardManagement').controller('CardManagementController', ['$scope', 'CardRepositoryService', 'MetricsCalculatorFactory', function($scope, CardRepositoryService, MetricsCalculatorFactory) {
  const vm = this;
  vm.cards = [];
  vm.selectedCard = null;
  vm.selectedCardMetrics = null;
  vm.loading = true;

  CardRepositoryService.getAllCards().then(cards => {
    vm.cards = cards;
    vm.loading = false;
    if (cards.length > 0) {
      vm.selectCard(cards[0]);
    }
  }).catch(() => {
    vm.loading = false;
  });

  vm.selectCard = (card) => {
    vm.selectedCard = card;
    vm.selectedCardMetrics = MetricsCalculatorFactory.calculateMetrics(card);
  };

  vm.isActive = (card) => {
    return vm.selectedCard && vm.selectedCard.cardId === card.cardId;
  };
}]);
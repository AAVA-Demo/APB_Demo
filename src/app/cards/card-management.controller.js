angular.module('creditCardApp').controller('CardManagementController', ['CardDataService', 'CardSelectionService', 'AnalyticsService', '$scope', '$routeParams', '$location', function(CardDataService, CardSelectionService, AnalyticsService, $scope, $routeParams, $location) {
  var vm = this;
  vm.cards = [];
  vm.selectedCard = null;
  vm.cardAnalysis = null;
  vm.loading = true;
  vm.error = null;

  function loadCards() {
    vm.loading = true;
    CardDataService.getAllCards().then(function(data) {
      vm.cards = data;
      vm.loading = false;
      if ($routeParams.cardId) {
        vm.selectCard($routeParams.cardId);
      }
    }).catch(function(err) {
      vm.error = 'Failed to load credit cards. Please try again.';
      vm.loading = false;
    });
  }

  vm.selectCard = function(cardId) {
    CardSelectionService.selectCard(cardId);
    CardDataService.getCardDetails(cardId).then(function(card) {
      vm.selectedCard = card;
      return AnalyticsService.getCardWiseAnalysis(cardId, 12);
    }).then(function(analysis) {
      vm.cardAnalysis = analysis;
      if (!$routeParams.cardId) {
        $location.path('/cards/' + cardId);
      }
    }).catch(function(err) {
      vm.error = 'Failed to load card details.';
    });
  };

  vm.isSelected = function(cardId) {
    return vm.selectedCard && vm.selectedCard.id === cardId;
  };

  vm.getUtilization = function(card) {
    if (!card.creditLimit || card.creditLimit === 0) return 0;
    return ((card.outstandingAmount / card.creditLimit) * 100).toFixed(1);
  };

  $scope.$on('cardSelected', function(event, cardId) {
    if (cardId) {
      vm.selectCard(cardId);
    }
  });

  loadCards();
}]);
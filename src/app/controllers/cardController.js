(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardController', ['$scope', '$routeParams', '$location', 'cardRepositoryService', 'transactionService', function($scope, $routeParams, $location, cardRepositoryService, transactionService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    $scope.cards = [];
    $scope.selectedCard = null;
    $scope.cardSpending = null;

    init();

    function init() {
      if ($routeParams.cardId) {
        loadCardDetail($routeParams.cardId);
      } else {
        loadCards();
      }
    }

    function loadCards() {
      cardRepositoryService.getUserCards()
        .then(cards => {
          $scope.cards = cards;
          vm.loading = false;
        })
        .catch(error => {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
          console.error('Card loading error:', error);
        });
    }

    function loadCardDetail(cardId) {
      cardRepositoryService.getUserCards()
        .then(cards => {
          $scope.selectedCard = cards.find(c => c.id === cardId);
          if (!$scope.selectedCard) {
            vm.error = 'Card not found';
            vm.loading = false;
            return;
          }
          return transactionService.getCardSpending(cardId);
        })
        .then(spending => {
          if (spending) {
            $scope.cardSpending = spending;
            vm.loading = false;
          }
        })
        .catch(error => {
          vm.error = 'Failed to load card details. Please try again.';
          vm.loading = false;
          console.error('Card detail error:', error);
        });
    }

    $scope.selectCard = function(cardId) {
      $location.path('/cards/' + cardId);
    };
  }]);
})();
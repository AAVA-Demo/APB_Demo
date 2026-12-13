(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardManagementController', ['$scope', '$routeParams', '$location', 'cardSelectionService', 'cardAnalyticsService', function($scope, $routeParams, $location, cardSelectionService, cardAnalyticsService) {
    const vm = this;
    vm.cards = [];
    vm.activeCard = null;
    vm.activeCardMetrics = null;
    vm.loading = true;
    vm.error = null;
    const loadCards = function() {
      vm.loading = true;
      vm.error = null;
      cardAnalyticsService.fetchAllCards('user123').then(cards => {
        vm.cards = cards;
        vm.loading = false;
        if ($routeParams.cardId) {
          vm.selectCard($routeParams.cardId);
        }
      }).catch(error => {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.selectCard = function(cardId) {
      cardSelectionService.setActiveCard(cardId);
      vm.activeCard = vm.cards.find(c => c.cardId === cardId);
      cardAnalyticsService.getCardMetrics(cardId).then(metrics => {
        vm.activeCardMetrics = metrics;
      }).catch(error => {
        console.error('Failed to load card metrics:', error);
      });
      if (!$routeParams.cardId) {
        $location.path('/cards/' + cardId);
      }
    };
    vm.backToList = function() {
      cardSelectionService.clearActiveCard();
      vm.activeCard = null;
      vm.activeCardMetrics = null;
      $location.path('/cards');
    };
    $scope.$on('cardChanged', function(event, cardId) {
      if (!vm.activeCard || vm.activeCard.cardId !== cardId) {
        vm.selectCard(cardId);
      }
    });
    loadCards();
  }]);
})();
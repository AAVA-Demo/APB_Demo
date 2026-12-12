(function() {
  'use strict';
  angular.module('cardManagement.module').controller('CardManagementController', ['CreditCardRepository', 'CardFilterService', 'CardAnalyticsService', '$scope', '$stateParams', '$interval', CardManagementController]);
  function CardManagementController(CreditCardRepository, CardFilterService, CardAnalyticsService, $scope, $stateParams, $interval) {
    var vm = this;
    vm.cards = [];
    vm.filteredCards = [];
    vm.selectedCard = null;
    vm.cardAnalytics = {};
    vm.loading = true;
    vm.error = null;
    vm.filterCriteria = {
      searchText: '',
      sortBy: 'cardNumber',
      cardType: ''
    };
    vm.init = function() {
      vm.loading = true;
      CreditCardRepository.getUserCards('current').then(function(cards) {
        vm.cards = cards;
        vm.filteredCards = cards;
        var cardIds = cards.map(function(card) { return card.cardId; });
        return CardAnalyticsService.getCardAnalytics(cardIds);
      }).then(function(analytics) {
        angular.forEach(analytics, function(analytic) {
          vm.cardAnalytics[analytic.cardId] = analytic;
        });
        if ($stateParams.cardId) {
          vm.selectCard($stateParams.cardId);
        }
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load card data';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.applyFilter = function() {
      vm.filteredCards = CardFilterService.filterCards(vm.cards, vm.filterCriteria);
    };
    vm.selectCard = function(cardId) {
      vm.selectedCard = vm.cards.find(function(card) { return card.cardId === cardId; });
    };
    vm.refresh = function() {
      CreditCardRepository.clearCache();
      vm.init();
    };
    vm.init();
    var refreshInterval = $interval(vm.refresh, 3000);
    $scope.$on('$destroy', function() {
      $interval.cancel(refreshInterval);
    });
  }
})();
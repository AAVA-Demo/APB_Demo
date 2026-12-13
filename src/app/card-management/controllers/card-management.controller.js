(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['CardManagementService', 'CardDataService', 'CardAnalyticsService', 'KPIService', '$scope', '$routeParams', function(CardManagementService, CardDataService, CardAnalyticsService, KPIService, $scope, $routeParams) {
      const vm = this;
      vm.loading = true;
      vm.cards = [];
      vm.activeCard = null;
      vm.analytics = null;
      vm.comparisonData = [];
      vm.selectedCardsForComparison = [];
      vm.init = function() {
        CardDataService.fetchAllCards()
          .then(function(cards) {
            vm.cards = cards;
            CardManagementService.setCards(cards);
            if ($routeParams.cardId) {
              CardManagementService.setActiveCard($routeParams.cardId);
            }
            vm.activeCard = CardManagementService.getActiveCard();
            if (vm.activeCard) {
              return CardAnalyticsService.getCardAnalytics(vm.activeCard.cardId);
            }
          })
          .then(function(analytics) {
            vm.analytics = analytics;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
            console.error('Failed to load card data', error);
          });
      };
      vm.selectCard = function(cardId) {
        CardManagementService.setActiveCard(cardId);
      };
      vm.toggleCardForComparison = function(cardId) {
        const index = vm.selectedCardsForComparison.indexOf(cardId);
        if (index > -1) {
          vm.selectedCardsForComparison.splice(index, 1);
        } else {
          vm.selectedCardsForComparison.push(cardId);
        }
      };
      vm.compareSelectedCards = function() {
        if (vm.selectedCardsForComparison.length < 2) {
          alert('Please select at least 2 cards to compare');
          return;
        }
        CardAnalyticsService.compareCards(vm.selectedCardsForComparison)
          .then(function(data) {
            vm.comparisonData = data;
          })
          .catch(function(error) {
            console.error('Failed to compare cards', error);
          });
      };
      $scope.$on('activeCardChanged', function(event, card) {
        vm.activeCard = card;
        CardAnalyticsService.getCardAnalytics(card.cardId)
          .then(function(analytics) {
            vm.analytics = analytics;
          });
      });
      vm.init();
    }]);
})();
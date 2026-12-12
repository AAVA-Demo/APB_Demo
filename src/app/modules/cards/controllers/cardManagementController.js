(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardManagementController', ['$scope', '$routeParams', 'cardSelectionService', 'cardAnalyticsService', 'cardRepositoryService', function($scope, $routeParams, cardSelectionService, cardAnalyticsService, cardRepositoryService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardAnalytics = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(cardId) {
        cardSelectionService.setActiveCard(cardId);
      };
      function init() {
        cardRepositoryService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            if ($routeParams.cardId) {
              loadCardDetails($routeParams.cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
      }
      function loadCardDetails(cardId) {
        vm.selectedCard = vm.cards.find(function(card) {
          return card.cardId === cardId;
        });
        cardAnalyticsService.getCardAnalytics(cardId)
          .then(function(analytics) {
            vm.selectedCardAnalytics = analytics;
          });
      }
      $scope.$on('card:selected', function(event, cardId) {
        loadCardDetails(cardId);
      });
      init();
    }]);
})();
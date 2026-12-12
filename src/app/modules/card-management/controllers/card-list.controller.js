(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardListController', ['$scope', '$location', 'CardManagementService', 'CardDataFactory', function($scope, $location, CardManagementService, CardDataFactory) {
      var vm = this;
      vm.cardListViewModel = {
        cards: [],
        selectedCardId: null,
        totalCards: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        isLoading: true
      };
      vm.selectCard = function(cardId) {
        CardManagementService.setSelectedCard(cardId);
        $location.path('/cards/' + cardId);
      };
      function init() {
        vm.cardListViewModel.isLoading = true;
        CardDataFactory.getAllCards()
          .then(function(cards) {
            vm.cardListViewModel.cards = cards;
            var aggregates = CardManagementService.cacheCards(cards);
            vm.cardListViewModel.totalCards = aggregates.totalCards;
            vm.cardListViewModel.totalCreditLimit = aggregates.totalCreditLimit;
            vm.cardListViewModel.totalAvailableCredit = aggregates.totalAvailableCredit;
            vm.cardListViewModel.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load cards:', error);
            vm.cardListViewModel.isLoading = false;
          });
      }
      init();
    }]);
})();
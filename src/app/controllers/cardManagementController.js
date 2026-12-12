(function() {
  'use strict';
  angular.module('creditCardApp').controller('cardManagementController', ['$scope', '$q', 'creditCardService', 'transactionService', function($scope, $q, creditCardService, transactionService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.loading = true;
    vm.error = null;
    vm.searchQuery = '';
    vm.filterCardType = '';
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      creditCardService.fetchAllCards().then(function(cards) {
        vm.cards = cards;
        var spendingPromises = vm.cards.map(function(card) {
          return transactionService.fetchCardSpending(card.cardId).then(function(spending) {
            card.spending = spending;
            return card;
          });
        });
        return $q.all(spendingPromises);
      }).then(function(enrichedCards) {
        vm.cards = enrichedCards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load cards. Please try again.';
        vm.loading = false;
      });
    }
    vm.toggleCardSelection = function(card) {
      card.isSelected = !card.isSelected;
      vm.selectedCards = vm.cards.filter(function(c) {
        return c.isSelected;
      });
    };
    vm.getFilteredCards = function() {
      return vm.cards.filter(function(card) {
        var matchesSearch = !vm.searchQuery || card.cardNumber.includes(vm.searchQuery) || card.cardHolderName.toLowerCase().includes(vm.searchQuery.toLowerCase());
        var matchesType = !vm.filterCardType || card.cardType === vm.filterCardType;
        return matchesSearch && matchesType;
      });
    };
    loadCards();
  }]);
})();
(function() {
  'use strict';
  angular.module('cardManagementModule')
    .controller('CardListController', CardListController);
  CardListController.$inject = ['$scope', 'CardManagementService', 'CardFilterService', 'TransactionDataFactory'];
  function CardListController($scope, CardManagementService, CardFilterService, TransactionDataFactory) {
    var vm = this;
    vm.cardManagementState = {
      allCards: [],
      filteredCards: [],
      selectedCard: null,
      filters: {
        issuer: '',
        cardType: '',
        status: ''
      },
      isLoading: true,
      error: null
    };
    vm.cardSpendDetails = {};
    function loadCards() {
      vm.cardManagementState.isLoading = true;
      CardManagementService.getAllCards().then(function(cards) {
        vm.cardManagementState.allCards = cards;
        vm.cardManagementState.filteredCards = cards;
        vm.cardManagementState.isLoading = false;
        cards.forEach(function(card) {
          loadCardSpendAnalysis(card.cardId);
        });
      }).catch(function(error) {
        vm.cardManagementState.error = 'Failed to load credit cards';
        vm.cardManagementState.isLoading = false;
      });
    }
    function loadCardSpendAnalysis(cardId) {
      TransactionDataFactory.fetchTransactionsByCard(cardId).then(function(transactions) {
        var categoryBreakdown = {};
        var totalSpend = 0;
        transactions.forEach(function(t) {
          totalSpend += t.amount;
          if (!categoryBreakdown[t.category]) {
            categoryBreakdown[t.category] = 0;
          }
          categoryBreakdown[t.category] += t.amount;
        });
        vm.cardSpendDetails[cardId] = {
          totalSpend: totalSpend,
          transactionCount: transactions.length,
          categoryBreakdown: categoryBreakdown
        };
      });
    }
    vm.onFilterChange = function() {
      vm.cardManagementState.filteredCards = CardFilterService.applyFilter(
        vm.cardManagementState.allCards,
        vm.cardManagementState.filters
      );
    };
    vm.selectCard = function(card) {
      vm.cardManagementState.selectedCard = card;
      CardManagementService.setSelectedCard(card);
    };
    vm.clearFilters = function() {
      vm.cardManagementState.filters = {issuer: '', cardType: '', status: ''};
      vm.cardManagementState.filteredCards = vm.cardManagementState.allCards;
    };
    loadCards();
  }
})();
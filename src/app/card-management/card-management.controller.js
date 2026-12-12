(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['CardManagementService', 'SpendAnalysisService', '$scope', '$filter', function(CardManagementService, SpendAnalysisService, $scope, $filter) {
    const vm = this;
    vm.cards = [];
    vm.filteredCards = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCards = [];
    vm.comparisonData = null;
    vm.selectedCardAnalysis = null;
    vm.filterCriteria = {
      cardType: '',
      bankName: '',
      sortBy: 'currentMonthSpend',
      sortOrder: 'desc'
    };
    vm.loadCards = function() {
      vm.loading = true;
      vm.error = null;
      CardManagementService.getUserCards().then(function(cards) {
        vm.cards = cards;
        vm.applyFilters();
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.applyFilters = function() {
      let filtered = vm.cards;
      if (vm.filterCriteria.cardType) {
        filtered = $filter('filter')(filtered, { cardType: vm.filterCriteria.cardType });
      }
      if (vm.filterCriteria.bankName) {
        filtered = $filter('filter')(filtered, { bankName: vm.filterCriteria.bankName });
      }
      filtered = $filter('orderBy')(filtered, vm.filterCriteria.sortBy, vm.filterCriteria.sortOrder === 'desc');
      vm.filteredCards = filtered;
    };
    vm.toggleCardSelection = function(card) {
      const idx = vm.selectedCards.indexOf(card.cardId);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        vm.selectedCards.push(card.cardId);
      }
    };
    vm.compareCards = function() {
      if (vm.selectedCards.length < 2) {
        alert('Please select at least 2 cards to compare');
        return;
      }
      SpendAnalysisService.compareCards(vm.selectedCards).then(function(data) {
        vm.comparisonData = data;
      }).catch(function(error) {
        alert('Failed to compare cards');
      });
    };
    vm.viewCardAnalysis = function(cardId) {
      SpendAnalysisService.getCardSpendAnalysis(cardId).then(function(data) {
        vm.selectedCardAnalysis = data;
      }).catch(function(error) {
        alert('Failed to load card analysis');
      });
    };
    vm.loadCards();
  }]);
  CardManagementController.$inject = ['CardManagementService', 'SpendAnalysisService', '$scope', '$filter'];
})();
(function() {
  'use strict';
  angular.module('creditCard.multiCard')
    .controller('MultiCardController', ['$scope', '$filter', 'CreditCardDataService', 'TransactionProcessingService', 'CardComparisonService', function($scope, $filter, CreditCardDataService, TransactionProcessingService, CardComparisonService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.selectedCards = [];
      vm.comparisonResult = null;
      vm.selectedCardAnalysis = null;
      vm.showComparison = false;
      vm.searchText = '';
      vm.filterStatus = '';
      var init = function() {
        CreditCardDataService.getCardPortfolio().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          $scope.$apply();
        }, function(error) {
          vm.error = 'Failed to load credit card data. Please try again.';
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.toggleCardSelection = function(card) {
        var index = vm.selectedCards.indexOf(card);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.indexOf(card) > -1;
      };
      vm.compareSelectedCards = function() {
        if (vm.selectedCards.length < 2) {
          alert('Please select at least 2 cards to compare.');
          return;
        }
        vm.comparisonResult = CardComparisonService.compareCards(vm.selectedCards);
        vm.showComparison = true;
      };
      vm.closeComparison = function() {
        vm.showComparison = false;
        vm.comparisonResult = null;
      };
      vm.viewCardDetails = function(cardId) {
        vm.loading = true;
        TransactionProcessingService.getCardSpendAnalysis(cardId).then(function(analysis) {
          vm.selectedCardAnalysis = analysis;
          vm.loading = false;
          $scope.$apply();
        }, function(error) {
          vm.error = 'Failed to load card spend analysis.';
          vm.loading = false;
          $scope.$apply();
        });
      };
      vm.closeCardDetails = function() {
        vm.selectedCardAnalysis = null;
      };
      vm.getFilteredCards = function() {
        var filtered = vm.cards;
        if (vm.searchText) {
          filtered = $filter('filter')(filtered, vm.searchText);
        }
        if (vm.filterStatus) {
          filtered = $filter('filter')(filtered, {status: vm.filterStatus});
        }
        return filtered;
      };
      init();
    }]);
})();
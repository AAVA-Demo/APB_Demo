(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .controller('TransactionListController', ['$scope', '$filter', 'TransactionService', 'CreditCardService', function($scope, $filter, TransactionService, CreditCardService) {
      const vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.cards = [];
      vm.selectedTransaction = null;
      vm.showDetailModal = false;
      vm.filterCriteria = {
        startDate: null,
        endDate: null,
        minAmount: null,
        maxAmount: null,
        cardId: null,
        category: null,
        merchantName: ''
      };
      vm.categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      vm.loading = true;
      vm.init = function() {
        vm.loadCards();
        vm.loadTransactions();
      };
      vm.loadCards = function() {
        CreditCardService.getCards().then(function(cards) {
          vm.cards = cards || [];
          $scope.$apply();
        }).catch(function(error) {
          console.error('Error loading cards:', error);
        });
      };
      vm.loadTransactions = function() {
        vm.loading = true;
        const startTime = Date.now();
        TransactionService.getTransactions(vm.filterCriteria.cardId, vm.filterCriteria)
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.applyFilters();
            vm.loading = false;
            const loadTime = Date.now() - startTime;
            console.log('Transactions loaded in ' + loadTime + 'ms');
            $scope.$apply();
          })
          .catch(function(error) {
            console.error('Error loading transactions:', error);
            vm.loading = false;
            $scope.$apply();
          });
      };
      vm.applyFilters = function() {
        vm.filteredTransactions = $filter('transactionFilter')(vm.transactions, vm.filterCriteria);
      };
      vm.clearFilters = function() {
        vm.filterCriteria = {
          startDate: null,
          endDate: null,
          minAmount: null,
          maxAmount: null,
          cardId: null,
          category: null,
          merchantName: ''
        };
        vm.loadTransactions();
      };
      vm.selectTransaction = function(transaction) {
        vm.selectedTransaction = transaction;
        vm.showDetailModal = true;
      };
      vm.closeDetailModal = function() {
        vm.showDetailModal = false;
        vm.selectedTransaction = null;
      };
      vm.init();
    }]);
})();
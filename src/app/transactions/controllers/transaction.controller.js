(function() {
  'use strict';
  angular.module('creditCard.transactions').controller('TransactionController', ['$scope', '$timeout', 'TransactionDataFactory', 'FilterService', 'CreditCardService', function($scope, $timeout, TransactionDataFactory, FilterService, CreditCardService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.transactions = [];
    vm.filteredTransactions = [];
    vm.cards = [];
    vm.filterService = FilterService;
    vm.pagination = {
      currentPage: 1,
      pageSize: 20,
      totalRecords: 0,
      totalPages: 0
    };
    vm.init = function() {
      vm.loadCards();
      vm.loadTransactions();
    };
    vm.loadCards = function() {
      CreditCardService.getCardMetadata().then(function(cards) {
        vm.cards = cards;
      }).catch(function(error) {
        console.error('Error loading cards:', error);
      });
    };
    vm.loadTransactions = function() {
      vm.loading = true;
      const params = {
        page: vm.pagination.currentPage,
        size: vm.pagination.pageSize
      };
      TransactionDataFactory.fetchTransactions(params).then(function(result) {
        vm.transactions = result.transactions;
        vm.pagination.totalRecords = result.totalCount;
        vm.pagination.totalPages = Math.ceil(result.totalCount / vm.pagination.pageSize);
        vm.enrichTransactions();
        vm.applyFilters();
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load transactions. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.enrichTransactions = function() {
      vm.transactions.forEach(function(transaction) {
        const card = vm.cards.find(c => c.id === transaction.cardId);
        if (card) {
          transaction.cardName = card.cardName || card.cardType;
        }
      });
    };
    vm.applyFilters = function() {
      vm.filteredTransactions = FilterService.applyFilters(vm.transactions);
    };
    vm.onFilterChange = function() {
      if (vm.debounceTimeout) {
        $timeout.cancel(vm.debounceTimeout);
      }
      vm.debounceTimeout = $timeout(function() {
        vm.applyFilters();
      }, 300);
    };
    vm.resetFilters = function() {
      FilterService.resetFilters();
      vm.applyFilters();
    };
    vm.formatCurrency = function(amount) {
      return '$' + (amount || 0).toFixed(2).replace(/\d(?=(\d{3})+\.)/g, '$&,');
    };
    vm.formatDate = function(date) {
      return new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
    };
    vm.init();
  }]);
})();
(function() {
  'use strict';
  angular.module('transactionManagement').controller('TransactionController', TransactionController);
  TransactionController.$inject = ['TransactionDataFactory', 'CardAnalysisService', 'CardMetadataFactory', 'DateUtilService'];
  function TransactionController(TransactionDataFactory, CardAnalysisService, CardMetadataFactory, DateUtilService) {
    var vm = this;
    vm.transactions = [];
    vm.cardSummaries = [];
    vm.loading = true;
    vm.error = null;
    vm.filterCriteria = {};
    vm.sortBy = 'transactionDate';
    vm.sortReverse = true;
    vm.init = function() {
      vm.loading = true;
      TransactionDataFactory.getTransactions({period: '12months'})
        .then(function(transactions) {
          vm.transactions = transactions;
          vm.cardSummaries = CardAnalysisService.analyzeByCard(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load transactions. Please try again.';
          vm.loading = false;
          console.error('Transaction loading error:', error);
        });
    };
    vm.applyFilter = function() {
      vm.loading = true;
      TransactionDataFactory.getTransactions(vm.filterCriteria)
        .then(function(transactions) {
          vm.transactions = transactions;
          vm.cardSummaries = CardAnalysisService.analyzeByCard(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to apply filter.';
          vm.loading = false;
        });
    };
    vm.setSortBy = function(field) {
      if (vm.sortBy === field) {
        vm.sortReverse = !vm.sortReverse;
      } else {
        vm.sortBy = field;
        vm.sortReverse = false;
      }
    };
    vm.init();
  }
})();
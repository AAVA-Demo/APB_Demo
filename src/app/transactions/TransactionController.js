(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('TransactionController', ['TransactionFilterService', 'CardAnalysisService', 'CreditCardDataService', 'TransactionRepository', '$scope', '$routeParams', '$location', function(TransactionFilterService, CardAnalysisService, CreditCardDataService, TransactionRepository, $scope, $routeParams, $location) {
      const vm = this;
      vm.transactions = [];
      vm.cards = [];
      vm.selectedCardId = '';
      vm.cardSummary = null;
      vm.currentPage = 1;
      vm.pageSize = 10;
      vm.totalPages = 1;
      vm.transaction = null;
      
      vm.init = function() {
        if ($routeParams.id) {
          vm.loadTransactionDetail($routeParams.id);
        } else {
          vm.loadCards();
          vm.loadTransactions();
        }
      };
      
      vm.loadCards = function() {
        CreditCardDataService.getAllCards().then(function(cards) {
          vm.cards = cards;
        });
      };
      
      vm.loadTransactions = function() {
        const filterCriteria = {
          selectedCardId: vm.selectedCardId,
          pageNumber: vm.currentPage,
          pageSize: vm.pageSize
        };
        TransactionFilterService.applyFilter(filterCriteria).then(function(transactions) {
          vm.transactions = transactions;
        });
      };
      
      vm.filterByCard = function() {
        vm.currentPage = 1;
        vm.loadTransactions();
        if (vm.selectedCardId) {
          CardAnalysisService.getCardSpendSummary(vm.selectedCardId).then(function(summary) {
            vm.cardSummary = summary;
          });
        } else {
          vm.cardSummary = null;
        }
      };
      
      vm.changePage = function(page) {
        if (page < 1 || page > vm.totalPages) return;
        vm.currentPage = page;
        vm.loadTransactions();
      };
      
      vm.getPages = function() {
        const pages = [];
        for (let i = 1; i <= vm.totalPages; i++) {
          pages.push(i);
        }
        return pages;
      };
      
      vm.viewDetail = function(txnId) {
        $location.path('/transactions/' + txnId);
      };
      
      vm.loadTransactionDetail = function(txnId) {
        TransactionRepository.getTransactionById(txnId).then(function(txn) {
          vm.transaction = txn;
        });
      };
      
      vm.init();
    }]);
})();
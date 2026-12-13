(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionListController', ['transactionService', 'creditCardService', '$scope', function(transactionService, creditCardService, $scope) {
      var vm = this;
      vm.transactions = [];
      vm.loading = true;
      vm.filter = {
        cardId: null,
        startDate: null,
        endDate: null,
        merchantName: '',
        minAmount: null,
        maxAmount: null,
        category: null
      };
      vm.pagination = {
        currentPage: 1,
        pageSize: 20,
        totalCount: 0,
        hasMore: false
      };
      vm.cards = [];

      function init() {
        loadCards();
        loadTransactions();
      }

      function loadCards() {
        creditCardService.getCardDetails()
          .then(function(cards) {
            vm.cards = cards;
          });
      }

      function loadTransactions() {
        vm.loading = true;
        transactionService.getTransactions(vm.pagination.currentPage, vm.pagination.pageSize, vm.filter)
          .then(function(response) {
            vm.transactions = response.transactions;
            vm.pagination.totalCount = response.totalCount;
            vm.pagination.hasMore = response.hasMore;
            vm.loading = false;
          })
          .catch(function(error) {
            console.error('Failed to load transactions', error);
            vm.loading = false;
          });
      }

      vm.applyFilter = function() {
        vm.pagination.currentPage = 1;
        loadTransactions();
      };

      vm.clearFilter = function() {
        vm.filter = {
          cardId: null,
          startDate: null,
          endDate: null,
          merchantName: '',
          minAmount: null,
          maxAmount: null,
          category: null
        };
        loadTransactions();
      };

      vm.nextPage = function() {
        if (vm.pagination.hasMore) {
          vm.pagination.currentPage++;
          loadTransactions();
        }
      };

      vm.prevPage = function() {
        if (vm.pagination.currentPage > 1) {
          vm.pagination.currentPage--;
          loadTransactions();
        }
      };

      init();
    }]);
})();
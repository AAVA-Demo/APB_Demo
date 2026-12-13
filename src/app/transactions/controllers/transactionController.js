(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .controller('TransactionController', ['$scope', '$stateParams', '$state', 'TransactionService', function($scope, $stateParams, $state, TransactionService) {
      var vm = this;
      vm.transactions = [];
      vm.transaction = null;
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        cardIds: [],
        startDate: null,
        endDate: null,
        minAmount: null,
        maxAmount: null,
        categories: []
      };
      vm.currentPage = 1;
      vm.pageSize = 10;
      vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      vm.init = function() {
        if ($stateParams.transactionId) {
          vm.loadTransactionDetail($stateParams.transactionId);
        } else {
          vm.loadTransactions();
        }
      };
      vm.loadTransactions = function() {
        vm.loading = true;
        vm.error = null;
        TransactionService.getTransactions(vm.filters).then(function(data) {
          vm.transactions = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transactions. Please try again.';
          vm.loading = false;
          vm.transactions = generateMockTransactions();
        });
      };
      vm.loadTransactionDetail = function(transactionId) {
        vm.loading = true;
        vm.error = null;
        TransactionService.getTransactionById(transactionId).then(function(data) {
          vm.transaction = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transaction details.';
          vm.loading = false;
          vm.transaction = generateMockTransactions().find(function(t) {
            return t.transactionId === transactionId;
          });
        });
      };
      vm.showDetail = function(transactionId) {
        $state.go('transactionDetail', {transactionId: transactionId});
      };
      vm.applyFilters = function() {
        vm.loadTransactions();
      };
      vm.clearFilters = function() {
        vm.filters = {
          cardIds: [],
          startDate: null,
          endDate: null,
          minAmount: null,
          maxAmount: null,
          categories: []
        };
        vm.loadTransactions();
      };
      vm.getPaginatedTransactions = function() {
        var start = (vm.currentPage - 1) * vm.pageSize;
        return vm.transactions.slice(start, start + vm.pageSize);
      };
      vm.getTotalPages = function() {
        return Math.ceil(vm.transactions.length / vm.pageSize);
      };
      vm.goToPage = function(page) {
        if (page >= 1 && page <= vm.getTotalPages()) {
          vm.currentPage = page;
        }
      };
      function generateMockTransactions() {
        var mockData = [];
        var merchants = ['Amazon', 'Walmart', 'Shell Gas', 'Starbucks', 'Netflix', 'Uber', 'McDonald\'s', 'Target', 'Best Buy', 'Whole Foods'];
        var categories = ['Shopping', 'Fuel', 'Food & Dining', 'Entertainment', 'Travel', 'Utilities'];
        var cards = [
          {id: 'card1', last4: '1234'},
          {id: 'card2', last4: '5678'},
          {id: 'card3', last4: '9012'}
        ];
        for (var i = 1; i <= 50; i++) {
          var card = cards[Math.floor(Math.random() * cards.length)];
          var date = new Date();
          date.setDate(date.getDate() - Math.floor(Math.random() * 365));
          mockData.push({
            transactionId: 'txn' + i,
            cardId: card.id,
            cardLast4: card.last4,
            date: date.toISOString(),
            merchant: merchants[Math.floor(Math.random() * merchants.length)],
            category: categories[Math.floor(Math.random() * categories.length)],
            amount: Math.floor(Math.random() * 10000) + 100,
            currency: 'INR',
            status: Math.random() > 0.2 ? 'posted' : 'pending',
            description: 'Transaction at merchant'
          });
        }
        return mockData.sort(function(a, b) {
          return new Date(b.date) - new Date(a.date);
        });
      }
      vm.init();
    }]);
})();
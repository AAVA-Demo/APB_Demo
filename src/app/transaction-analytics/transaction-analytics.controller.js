(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('TransactionAnalyticsController', ['$scope', 'TransactionService', 'AnalyticsService', function($scope, TransactionService, AnalyticsService) {
      var vm = this;
      vm.transactions = [];
      vm.categorySummaries = [];
      vm.loading = true;
      vm.error = null;
      vm.filter = {
        startDate: null,
        endDate: null,
        cardIds: [],
        categories: []
      };
      vm.selectedCategory = null;
      vm.categoryTransactions = [];
      
      function init() {
        loadTransactions();
      }
      
      function loadTransactions() {
        TransactionService.getTransactions(vm.filter).then(function(transactions) {
          vm.transactions = transactions;
          vm.categorySummaries = AnalyticsService.aggregateByCategory(transactions);
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
        });
      }
      
      vm.applyFilter = function() {
        vm.loading = true;
        loadTransactions();
      };
      
      vm.onCategoryClick = function(category) {
        vm.selectedCategory = category;
        vm.categoryTransactions = vm.transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
      
      init();
    }]);
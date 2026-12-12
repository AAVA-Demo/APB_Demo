(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('transactionController', ['$scope', 'transactionDataService', 'cardManagementService', 'transactionAnalyticsFactory', function($scope, transactionDataService, cardManagementService, transactionAnalyticsFactory) {
      const vm = this;
      vm.loading = true;
      vm.error = null;
      vm.transactions = [];
      vm.cards = [];
      vm.selectedCardId = null;
      vm.monthlyTrends = [];
      vm.currentPage = 1;
      vm.pageSize = 50;
      vm.totalPages = 1;
      
      function loadCards() {
        cardManagementService.getCards()
          .then(function(cards) {
            vm.cards = cards;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load cards';
            $scope.$apply();
          });
      }
      
      vm.loadTransactions = function() {
        vm.loading = true;
        transactionDataService.getTransactions(vm.selectedCardId, vm.currentPage, vm.pageSize)
          .then(function(result) {
            vm.transactions = result.transactions;
            vm.totalPages = result.totalPages;
            if (vm.selectedCardId) {
              vm.monthlyTrends = transactionAnalyticsFactory.getMonthlyTrends(vm.selectedCardId, vm.transactions);
            } else {
              vm.monthlyTrends = [];
            }
            vm.loading = false;
            $scope.$apply();
          })
          .catch(function(error) {
            vm.error = 'Failed to load transactions';
            vm.loading = false;
            $scope.$apply();
          });
      };
      
      vm.filterByCard = function() {
        vm.currentPage = 1;
        vm.loadTransactions();
      };
      
      vm.nextPage = function() {
        if (vm.currentPage < vm.totalPages) {
          vm.currentPage++;
          vm.loadTransactions();
        }
      };
      
      vm.prevPage = function() {
        if (vm.currentPage > 1) {
          vm.currentPage--;
          vm.loadTransactions();
        }
      };
      
      function init() {
        loadCards();
        vm.loadTransactions();
      }
      
      init();
    }]);
})();
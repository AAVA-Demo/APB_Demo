(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['$scope', 'AuthService', 'TransactionDataFactory', 'AnalyticsEngineService', 'TransactionSearchService', 'SPENDING_CATEGORIES', AnalyticsController]);
  function AnalyticsController($scope, AuthService, TransactionDataFactory, AnalyticsEngineService, TransactionSearchService, SPENDING_CATEGORIES) {
    var vm = this;
    vm.analytics = {};
    vm.transactions = [];
    vm.filteredTransactions = [];
    vm.loading = true;
    vm.error = null;
    vm.categories = SPENDING_CATEGORIES;
    vm.selectedCategory = '';
    vm.filterCriteria = {};
    vm.applyFilter = function() {
      vm.filteredTransactions = TransactionSearchService.filterTransactions(vm.transactions, vm.filterCriteria);
      var filteredAnalytics = AnalyticsEngineService.processTransactions(vm.filteredTransactions);
      vm.updateCharts(filteredAnalytics);
    };
    vm.updateCharts = function(analytics) {
      $scope.$broadcast('chart:update', analytics);
    };
    function loadAnalytics() {
      AuthService.validateSession().then(function(userId) {
        var now = new Date();
        var twelveMonthsAgo = new Date();
        twelveMonthsAgo.setMonth(now.getMonth() - 12);
        var dateRange = {
          from: twelveMonthsAgo.toISOString().split('T')[0],
          to: now.toISOString().split('T')[0]
        };
        TransactionDataFactory.getTransactions(userId, dateRange).then(function(transactions) {
          vm.transactions = transactions;
          vm.filteredTransactions = transactions;
          vm.analytics = AnalyticsEngineService.processTransactions(transactions);
          vm.loading = false;
          vm.updateCharts(vm.analytics);
        }, function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      });
    }
    loadAnalytics();
  }
})();
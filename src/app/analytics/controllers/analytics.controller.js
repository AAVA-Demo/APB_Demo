(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['TransactionDataService', 'AnalyticsEngineService'];
  function AnalyticsController(TransactionDataService, AnalyticsEngineService) {
    var vm = this;
    vm.transactions = [];
    vm.categoryData = [];
    vm.monthlyData = [];
    vm.loading = true;
    vm.error = null;
    vm.filterParams = {cardId: '', startDate: '', endDate: '', categories: []};
    vm.init = function() {
      vm.loadAnalytics();
    };
    vm.loadAnalytics = function() {
      vm.loading = true;
      TransactionDataService.getTransactions(vm.filterParams)
        .then(function(transactions) {
          vm.transactions = transactions;
          vm.categoryData = AnalyticsEngineService.aggregateByCategory(transactions);
          vm.monthlyData = AnalyticsEngineService.aggregateByMonth(transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data.';
          vm.loading = false;
        });
    };
    vm.applyFilter = function() {
      vm.loadAnalytics();
    };
    vm.init();
  }
})();
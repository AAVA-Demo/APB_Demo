(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['$scope', 'TransactionService', 'CategorizationService', 'TrendAnalysisService'];
  function AnalyticsController($scope, TransactionService, CategorizationService, TrendAnalysisService) {
    var vm = this;
    vm.categoryData = [];
    vm.trendData = [];
    vm.loading = true;
    vm.error = null;
    vm.viewMode = 'category';
    vm.init = init;
    vm.loadAnalytics = loadAnalytics;
    vm.switchView = switchView;
    vm.init();
    function init() {
      vm.loadAnalytics();
    }
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      var userId = 'current-user';
      var dateRange = { from: new Date(new Date().setMonth(new Date().getMonth() - 6)), to: new Date() };
      TransactionService.getTransactions(userId, dateRange)
        .then(function(transactions) {
          var categorizedTransactions = CategorizationService.categorizeTransactions(transactions);
          vm.categoryData = TrendAnalysisService.calculateCategorySpend(categorizedTransactions);
          vm.trendData = TrendAnalysisService.calculateMonthlyTrends(categorizedTransactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again.';
          vm.loading = false;
        });
    }
    function switchView(mode) {
      vm.viewMode = mode;
    }
  }
})();
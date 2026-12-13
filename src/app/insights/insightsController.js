(function() {
  'use strict';
  angular.module('insightsModule')
    .controller('InsightsController', ['$scope', 'InsightsService', 'AuthService', 'TransactionService', function($scope, InsightsService, AuthService, TransactionService) {
      const vm = this;
      vm.insights = {};
      vm.categoryDetail = null;
      vm.loading = true;
      vm.error = null;
      vm.categoryChartData = [];
      vm.categoryChartLabels = [];
      vm.monthlyChartData = [];
      vm.monthlyChartLabels = [];
      vm.cardChartData = [];
      vm.cardChartLabels = [];
      function init() {
        AuthService.authenticate().then(function(auth) {
          loadInsights(auth.userId);
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      function loadInsights(userId) {
        InsightsService.getSpendingInsights(userId).then(function(data) {
          vm.insights = data;
          $scope.insights = data;
          vm.categoryChartLabels = data.categoryBreakdown.map(c => c.category);
          vm.categoryChartData = data.categoryBreakdown.map(c => c.amount);
          vm.monthlyChartLabels = data.monthlyTrends.map(m => m.month);
          vm.monthlyChartData = data.monthlyTrends.map(m => m.totalSpend);
          vm.cardChartLabels = data.cardWiseSpend.map(c => c.cardName);
          vm.cardChartData = data.cardWiseSpend.map(c => c.spend);
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load insights';
          vm.loading = false;
        });
      }
      vm.onCategorySelect = function(category) {
        TransactionService.getTransactions().then(function(transactions) {
          vm.categoryDetail = InsightsService.getCategoryInsight(category, transactions);
          $scope.categoryDetail = vm.categoryDetail;
        });
      };
      init();
    }]);
})();
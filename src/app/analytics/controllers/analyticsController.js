(function() {
  'use strict';
  angular.module('analytics').controller('AnalyticsController', ['transactionDataService', '$scope', function(transactionDataService, $scope) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.categoryChartData = null;
    vm.monthlyChartData = null;
    transactionDataService.getTransactions({ from: '2024-01-01', to: '2024-12-31' }).then(function(data) {
      vm.analyticsData = data;
      vm.categoryChartData = {
        labels: data.categoryBreakdown.map(function(item) { return item.category; }),
        data: data.categoryBreakdown.map(function(item) { return item.totalSpend; }),
        type: 'pie'
      };
      vm.monthlyChartData = {
        labels: data.monthlyTrends.map(function(item) { return item.month; }),
        data: data.monthlyTrends.map(function(item) { return item.totalSpend; }),
        type: 'line'
      };
      vm.loading = false;
    }).catch(function(err) {
      vm.error = 'Failed to load analytics data';
      vm.loading = false;
    });
  }]);
  angular.module('analytics').controller('AnalyticsController').$inject = ['transactionDataService', '$scope'];
})();
(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$q', 'TransactionDataService', function($scope, $q, TransactionDataService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.categoryLabels = [];
      vm.categoryData = [];
      vm.categoryColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
      vm.monthlyLabels = [];
      vm.monthlyData = [];
      vm.chartOptions = {
        responsive: true,
        maintainAspectRatio: true,
        legend: {
          display: true,
          position: 'bottom'
        }
      };
      vm.init = function() {
        $q.all([
          TransactionDataService.getCategorySpending(),
          TransactionDataService.getMonthlyTrend()
        ])
        .then(function(results) {
          var categoryData = results[0];
          var monthlyData = results[1];
          if (categoryData && categoryData.categories) {
            vm.categoryLabels = categoryData.categories.map(function(cat) { return cat.name; });
            vm.categoryData = categoryData.categories.map(function(cat) { return cat.amount; });
          }
          if (monthlyData && monthlyData.months && monthlyData.spendData) {
            vm.monthlyLabels = monthlyData.months;
            vm.monthlyData = [monthlyData.spendData];
          }
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data. Please try again later.';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();
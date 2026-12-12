(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['$scope', 'AnalyticsService', 'ChartDataService', function($scope, AnalyticsService, ChartDataService) {
      const vm = this;
      vm.analyticsData = null;
      vm.chartConfig = null;
      vm.filteredTransactions = [];
      vm.selectedCategory = null;
      vm.loading = true;
      vm.error = null;
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        const dateRange = {
          startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
          endDate: new Date()
        };
        AnalyticsService.getAnalyticsData(dateRange)
          .then(function(data) {
            vm.analyticsData = data;
            vm.filteredTransactions = data.transactions;
            vm.chartConfig = ChartDataService.prepareChartData(data.categoryBreakdown);
            vm.loading = false;
            vm.renderChart();
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      vm.renderChart = function() {
        if (!vm.chartConfig) return;
        $scope.$applyAsync(function() {
          const ctx = document.getElementById('categoryChart');
          if (ctx && window.Chart) {
            if (vm.chart) {
              vm.chart.destroy();
            }
            vm.chart = new Chart(ctx, {
              type: 'pie',
              data: vm.chartConfig,
              options: {
                responsive: true,
                onClick: function(event, elements) {
                  if (elements.length > 0) {
                    const index = elements[0]._index;
                    const category = vm.chartConfig.labels[index];
                    vm.filterByCategory(category);
                    $scope.$apply();
                  }
                }
              }
            });
          }
        });
      };
      vm.filterByCategory = function(category) {
        vm.selectedCategory = category;
        vm.filteredTransactions = AnalyticsService.filterTransactionsByCategory(
          vm.analyticsData.transactions,
          category
        );
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.filteredTransactions = vm.analyticsData.transactions;
      };
      vm.loadAnalytics();
      $scope.$on('$destroy', function() {
        if (vm.chart) {
          vm.chart.destroy();
        }
      });
    }]);
})();
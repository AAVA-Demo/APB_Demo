(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('AnalyticsController', ['CategoryAggregationService', 'TrendAnalysisService', '$scope', function(CategoryAggregationService, TrendAnalysisService, $scope) {
      const vm = this;
      vm.categoryChartData = null;
      vm.trendChartData = null;
      vm.categorySpend = [];
      vm.monthlyTrends = [];
      
      vm.init = function() {
        vm.loadCategoryData();
        vm.loadTrendData();
      };
      
      vm.loadCategoryData = function() {
        CategoryAggregationService.getCategorySpend().then(function(categories) {
          vm.categorySpend = categories;
          vm.categoryChartData = {
            labels: categories.map(function(c) { return c.category; }),
            datasets: [{
              label: 'Spending by Category',
              data: categories.map(function(c) { return c.totalSpend; }),
              backgroundColor: [
                '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
              ]
            }]
          };
        });
      };
      
      vm.loadTrendData = function() {
        TrendAnalysisService.getMonthlyTrends(null).then(function(trends) {
          vm.monthlyTrends = trends;
          vm.trendChartData = {
            labels: trends.map(function(t) { return t.month; }),
            datasets: [{
              label: 'Monthly Spend',
              data: trends.map(function(t) { return t.totalSpend; }),
              borderColor: '#36A2EB',
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              fill: true
            }]
          };
        });
      };
      
      vm.init();
    }]);
})();
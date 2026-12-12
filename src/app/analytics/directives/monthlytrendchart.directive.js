(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('monthlyTrendChart', ['ChartConfigFactory', function(ChartConfigFactory) {
      return {
        restrict: 'E',
        scope: {
          chartData: '='
        },
        template: '<div class="chart-container">' +
                  '  <h4>Monthly Spending Trends</h4>' +
                  '  <canvas id="trendChart" class="chart chart-line" ' +
                  '          chart-data="data" chart-labels="labels" chart-series="series" ' +
                  '          chart-options="options" chart-colors="colors"></canvas>' +
                  '</div>',
        link: function(scope, element, attrs) {
          scope.labels = [];
          scope.series = ['Total Spend'];
          scope.data = [[]];
          scope.colors = ChartConfigFactory.getLineColors();
          scope.options = ChartConfigFactory.getLineOptions();
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              scope.labels = newData.map(function(item) { 
                const date = new Date(item.month + '-01');
                return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
              });
              scope.data = [newData.map(function(item) { return item.totalSpend; })];
            }
          }, true);
        }
      };
    }]);
})();
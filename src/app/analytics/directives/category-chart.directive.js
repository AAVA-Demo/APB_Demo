(function() {
  'use strict';
  angular.module('analyticsModule').directive('categoryChart', ['AnalyticsService', function(AnalyticsService) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="categoryChart" class="chart chart-pie" chart-data="chartData" chart-labels="chartLabels" chart-options="chartOptions"></canvas>',
      link: function(scope) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            scope.chartLabels = newData.map(function(item) { return item.category; });
            scope.chartData = newData.map(function(item) { return item.totalAmount; });
            scope.chartOptions = {
              responsive: true,
              maintainAspectRatio: true,
              legend: { display: true, position: 'right' }
            };
          }
        });
      }
    };
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('chartDirective', [function() {
      return {
        restrict: 'A',
        scope: {
          chartType: '@',
          chartData: '=',
          onClick: '&'
        },
        link: function(scope, element, attrs) {
          var chart = null;
          function renderChart() {
            if (!scope.chartData || scope.chartData.length === 0) return;
            var ctx = element[0].getContext('2d');
            if (chart) {
              chart.destroy();
            }
            var chartConfig = {
              type: scope.chartType || 'line',
              data: {},
              options: {
                responsive: true,
                maintainAspectRatio: true,
                onClick: function(evt, items) {
                  if (items.length > 0 && scope.onClick) {
                    var index = items[0]._index;
                    var label = chart.data.labels[index];
                    scope.$apply(function() {
                      scope.onClick({category: label});
                    });
                  }
                }
              }
            };
            if (scope.chartType === 'line') {
              chartConfig.data = {
                labels: scope.chartData.map(function(d) { return d.month; }),
                datasets: [{
                  label: 'Monthly Spend',
                  data: scope.chartData.map(function(d) { return d.totalSpend; }),
                  borderColor: 'rgb(75, 192, 192)',
                  backgroundColor: 'rgba(75, 192, 192, 0.2)',
                  fill: true
                }]
              };
            } else if (scope.chartType === 'pie' || scope.chartType === 'doughnut') {
              var colors = [
                'rgba(255, 99, 132, 0.8)',
                'rgba(54, 162, 235, 0.8)',
                'rgba(255, 206, 86, 0.8)',
                'rgba(75, 192, 192, 0.8)',
                'rgba(153, 102, 255, 0.8)',
                'rgba(255, 159, 64, 0.8)',
                'rgba(199, 199, 199, 0.8)',
                'rgba(83, 102, 255, 0.8)',
                'rgba(255, 99, 255, 0.8)'
              ];
              chartConfig.data = {
                labels: scope.chartData.map(function(d) { return d.category; }),
                datasets: [{
                  label: 'Category Spend',
                  data: scope.chartData.map(function(d) { return d.totalAmount; }),
                  backgroundColor: colors
                }]
              };
            }
            chart = new Chart(ctx, chartConfig);
          }
          scope.$on('renderCharts', function(event, data) {
            renderChart();
          });
          scope.$watch('chartData', function(newVal, oldVal) {
            if (newVal && newVal.length > 0) {
              renderChart();
            }
          }, true);
        }
      };
    }]);
})();
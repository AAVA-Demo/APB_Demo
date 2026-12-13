(function() {
  'use strict';
  angular.module('app.analytics').directive('spendingChart', ['CategoryFactory', function(CategoryFactory) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            renderChart(newData);
          }
        }, true);
        function renderChart(data) {
          var canvas = element.find('canvas')[0];
          if (!canvas) return;
          var ctx = canvas.getContext('2d');
          if (chart) {
            chart.destroy();
          }
          if (scope.chartType === 'pie') {
            var labels = data.map(function(item) { return item.categoryName; });
            var values = data.map(function(item) { return item.totalSpend; });
            var colors = data.map(function(item) { return CategoryFactory.getCategoryColor(item.categoryName); });
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                legend: {
                  position: 'right'
                }
              }
            });
          } else if (scope.chartType === 'line') {
            var labels = data.map(function(item) { return item.month; });
            var values = data.map(function(item) { return item.totalSpend; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: values,
                  borderColor: '#3498db',
                  backgroundColor: 'rgba(52, 152, 219, 0.2)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                }
              }
            });
          }
        }
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();
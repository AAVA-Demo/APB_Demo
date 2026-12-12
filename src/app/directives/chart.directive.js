(function() {
  'use strict';
  angular.module('creditCardApp').directive('chartDirective', ['$timeout', chartDirective]);
  function chartDirective($timeout) {
    return {
      restrict: 'A',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      link: function(scope, element, attrs) {
        var chart = null;
        function renderChart() {
          if (chart) {
            chart.destroy();
          }
          var ctx = element[0].getContext('2d');
          if (scope.chartType === 'pie') {
            var labels = scope.chartData.map(function(d) { return d.categoryName; });
            var data = scope.chartData.map(function(d) { return d.amount; });
            var colors = scope.chartData.map(function(d) { return d.color; });
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true
              }
            });
          } else if (scope.chartType === 'line') {
            var labels = scope.chartData.map(function(d) { return d.month; });
            var data = scope.chartData.map(function(d) { return d.totalSpend; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: data,
                  borderColor: '#36A2EB',
                  fill: false
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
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
        scope.$watch('chartData', function(newVal) {
          if (newVal && newVal.length > 0) {
            $timeout(renderChart, 100);
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }
})();
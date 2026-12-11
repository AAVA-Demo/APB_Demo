(function() {
  'use strict';
  angular.module('creditCardApp').directive('chartDirective', ['$timeout', chartDirective]);
  function chartDirective($timeout) {
    return {
      restrict: 'A',
      scope: {
        chartType: '@',
        chartData: '='
      },
      link: function(scope, element, attrs) {
        var chart = null;
        var ctx = element[0].getContext('2d');
        function renderChart() {
          if (chart) chart.destroy();
          if (!scope.chartData) return;
          var config = {};
          if (scope.chartType === 'line') {
            var labels = scope.chartData.map(function(d) { return d.month; });
            var data = scope.chartData.map(function(d) { return d.totalSpend; });
            config = {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: data,
                  borderColor: 'rgb(75, 192, 192)',
                  fill: false
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false
              }
            };
          } else if (scope.chartType === 'pie') {
            var labels = scope.chartData.map(function(d) { return d.category; });
            var data = scope.chartData.map(function(d) { return d.totalSpend; });
            config = {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: data,
                  backgroundColor: [
                    'rgb(255, 99, 132)',
                    'rgb(54, 162, 235)',
                    'rgb(255, 206, 86)',
                    'rgb(75, 192, 192)',
                    'rgb(153, 102, 255)',
                    'rgb(255, 159, 64)',
                    'rgb(199, 199, 199)',
                    'rgb(83, 102, 255)',
                    'rgb(255, 99, 255)'
                  ]
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false
              }
            };
          }
          chart = new Chart(ctx, config);
        }
        scope.$watch('chartData', function(newVal) {
          if (newVal) {
            $timeout(renderChart, 100);
          }
        }, true);
        scope.$on('chart:update', function(event, analytics) {
          if (scope.chartType === 'line') {
            scope.chartData = analytics.monthlyTrends;
          } else if (scope.chartType === 'pie') {
            scope.chartData = analytics.categoryBreakdown;
          }
        });
      }
    };
  }
})();
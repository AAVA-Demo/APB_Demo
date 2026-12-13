(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          type: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              $timeout(function() {
                renderChart(newData);
              }, 100);
            }
          });
          function renderChart(data) {
            var ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) {
              chart.destroy();
            }
            if (scope.type === 'line') {
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: data.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data.map(function(d) { return d.totalSpend; }),
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
            } else if (scope.type === 'pie') {
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: data.map(function(d) { return d.categoryName; }),
                  datasets: [{
                    data: data.map(function(d) { return d.amount; }),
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
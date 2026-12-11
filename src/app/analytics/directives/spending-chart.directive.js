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
            if (newData) {
              $timeout(function() {
                var ctx = document.getElementById(scope.chartId);
                if (!ctx) return;
                if (chart) chart.destroy();
                if (scope.type === 'trend') {
                  chart = new Chart(ctx, {
                    type: 'line',
                    data: {
                      labels: newData.map(function(d) { return d.month; }),
                      datasets: [{
                        label: 'Monthly Spend',
                        data: newData.map(function(d) { return d.totalSpend; }),
                        borderColor: '#3498db',
                        backgroundColor: 'rgba(52, 152, 219, 0.2)',
                        fill: true
                      }]
                    },
                    options: {
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        yAxes: [{ ticks: { beginAtZero: true } }]
                      }
                    }
                  });
                } else if (scope.type === 'category') {
                  chart = new Chart(ctx, {
                    type: 'bar',
                    data: {
                      labels: newData.map(function(d) { return d.category; }),
                      datasets: [{
                        label: 'Spending by Category',
                        data: newData.map(function(d) { return d.amount; }),
                        backgroundColor: ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6']
                      }]
                    },
                    options: {
                      responsive: true,
                      maintainAspectRatio: false,
                      scales: {
                        yAxes: [{ ticks: { beginAtZero: true } }]
                      }
                    }
                  });
                }
              }, 100);
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
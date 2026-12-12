(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          type: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
          let chartInstance = null;
          scope.$watch('data', function(newData) {
            if (newData) {
              $timeout(function() {
                renderChart(newData);
              }, 100);
            }
          });
          function renderChart(data) {
            const canvas = document.getElementById(scope.chartId);
            if (!canvas) return;
            const ctx = canvas.getContext('2d');
            if (chartInstance) {
              chartInstance.destroy();
            }
            if (scope.type === 'category') {
              const labels = data.map(function(d) { return d.category; });
              const values = data.map(function(d) { return d.total; });
              chartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Spending by Category',
                    data: values,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: { beginAtZero: true }
                    }]
                  }
                }
              });
            } else if (scope.type === 'trend') {
              const labels = data.map(function(d) { return d.month; });
              const values = data.map(function(d) { return d.total; });
              chartInstance = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spending Trend',
                    data: values,
                    backgroundColor: 'rgba(255, 99, 132, 0.2)',
                    borderColor: 'rgba(255, 99, 132, 1)',
                    borderWidth: 2,
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: { beginAtZero: true }
                    }]
                  }
                }
              });
            }
          }
          scope.$on('$destroy', function() {
            if (chartInstance) {
              chartInstance.destroy();
            }
          });
        }
      };
    }]);
})();
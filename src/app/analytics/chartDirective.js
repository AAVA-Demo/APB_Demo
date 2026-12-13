(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartType: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.length > 0) {
              var canvas = element.find('canvas')[0];
              var ctx = canvas.getContext('2d');
              if (chart) chart.destroy();
              if (scope.chartType === 'category') {
                chart = new Chart(ctx, {
                  type: 'bar',
                  data: {
                    labels: newData.map(function(d) { return d.category; }),
                    datasets: [{
                      label: 'Spending by Category',
                      data: newData.map(function(d) { return d.totalAmount; }),
                      backgroundColor: 'rgba(54, 162, 235, 0.6)',
                      borderColor: 'rgba(54, 162, 235, 1)',
                      borderWidth: 1
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { yAxes: [{ ticks: { beginAtZero: true } }] }
                  }
                });
              } else if (scope.chartType === 'trend') {
                chart = new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: newData.map(function(d) { return d.month; }),
                    datasets: [{
                      label: 'Monthly Spending Trend',
                      data: newData.map(function(d) { return d.totalSpend; }),
                      backgroundColor: 'rgba(255, 99, 132, 0.2)',
                      borderColor: 'rgba(255, 99, 132, 1)',
                      borderWidth: 2,
                      fill: true
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    scales: { yAxes: [{ ticks: { beginAtZero: true } }] }
                  }
                });
              }
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('app.analytics').directive('spendingChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{canvasId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.canvasId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            $timeout(function() {
              var ctx = document.getElementById(scope.canvasId);
              if (ctx) {
                if (chart) {
                  chart.destroy();
                }
                var labels = [];
                var data = [];
                if (scope.chartType === 'pie') {
                  labels = newData.map(function(item) { return item.category; });
                  data = newData.map(function(item) { return item.totalSpend; });
                  chart = new Chart(ctx, {
                    type: 'pie',
                    data: {
                      labels: labels,
                      datasets: [{
                        data: data,
                        backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
                      }]
                    },
                    options: {
                      responsive: true,
                      maintainAspectRatio: false
                    }
                  });
                } else if (scope.chartType === 'line') {
                  labels = newData.map(function(item) { return item.month; });
                  data = newData.map(function(item) { return item.totalSpend; });
                  chart = new Chart(ctx, {
                    type: 'line',
                    data: {
                      labels: labels,
                      datasets: [{
                        label: 'Monthly Spend',
                        data: data,
                        borderColor: '#36A2EB',
                        backgroundColor: 'rgba(54, 162, 235, 0.2)',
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
            }, 100);
          }
        });
      }
    };
  }]);
})();
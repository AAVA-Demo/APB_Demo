(function() {
  'use strict';
  angular.module('app.analytics').directive('spendingChart', function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@'
      },
      template: '<canvas id="{{chartId}}"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        scope.$watch('chartData', function(newData) {
          if (newData && newData.length > 0) {
            var canvas = element.find('canvas')[0];
            var ctx = canvas.getContext('2d');
            if (scope.chartType === 'category') {
              var labels = newData.map(function(d) { return d.category; });
              var data = newData.map(function(d) { return d.totalAmount; });
              new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: labels,
                  datasets: [{
                    data: data,
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  animation: { duration: 500 }
                }
              });
            } else if (scope.chartType === 'trend') {
              var labels = newData.map(function(d) { return d.month; });
              var data = newData.map(function(d) { return d.totalSpend; });
              new Chart(ctx, {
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
                  animation: { duration: 500 },
                  scales: {
                    yAxes: [{
                      ticks: { beginAtZero: true }
                    }]
                  }
                }
              });
            }
          }
        });
      }
    };
  });
})();
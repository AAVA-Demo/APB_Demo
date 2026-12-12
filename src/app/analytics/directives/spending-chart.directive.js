(function() {
  'use strict';
  angular.module('analyticsModule').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        chartType: '@',
        chartTitle: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart_' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('chartData', function(newData) {
          if (!newData) return;
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          if (chart) chart.destroy();
          if (scope.chartType === 'pie') {
            var labels = Object.keys(newData);
            var data = Object.values(newData);
            chart = new Chart(ctx, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{ data: data, backgroundColor: ['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'] }]
              },
              options: { responsive: true, maintainAspectRatio: false, title: { display: true, text: scope.chartTitle } }
            });
          } else if (scope.chartType === 'line') {
            var labels = newData.map(function(d) { return d.month; });
            var data = newData.map(function(d) { return d.spend; });
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{ label: 'Monthly Spend', data: data, borderColor: '#007bff', fill: false, tension: 0.1 }]
              },
              options: { responsive: true, maintainAspectRatio: false, title: { display: true, text: scope.chartTitle }, scales: { yAxes: [{ ticks: { beginAtZero: true } }] } }
            });
          }
        }, true);
      }
    };
  }]);
})();
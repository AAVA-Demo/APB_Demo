(function() {
  'use strict';
  angular.module('creditCardApp.analytics').directive('analyticsChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '<',
        type: '@'
      },
      template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
        var chart = null;
        scope.$watch('data', function(newData) {
          if (!newData) return;
          $timeout(function() {
            var ctx = document.getElementById(scope.chartId);
            if (!ctx) return;
            if (chart) chart.destroy();
            if (scope.type === 'category') {
              chart = new Chart(ctx, {
                type: 'pie',
                data: {
                  labels: newData.map(function(d) { return d.category; }),
                  datasets: [{
                    data: newData.map(function(d) { return d.total; }),
                    backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
            } else if (scope.type === 'trend') {
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: newData.map(function(d) { return d.month; }),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: newData.map(function(d) { return d.total; }),
                    borderColor: '#36A2EB',
                    fill: false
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
          }, 100);
        });
        scope.$on('$destroy', function() {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();
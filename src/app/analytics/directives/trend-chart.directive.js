(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('trendChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div><canvas id="trendChart" width="400" height="200"></canvas></div>',
        link: function(scope, element, attrs) {
          let chart = null;
          function renderChart() {
            if (!scope.data || scope.data.length === 0) return;
            const ctx = element.find('canvas')[0].getContext('2d');
            const labels = scope.data.map(function(d) { return d.month; });
            const values = scope.data.map(function(d) { return d.totalSpend; });
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: values,
                  borderColor: '#36A2EB',
                  backgroundColor: 'rgba(54, 162, 235, 0.2)',
                  fill: true
                }]
              },
              options: {
                responsive: true,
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
          scope.$watch('data', function(newVal) {
            if (newVal) {
              $timeout(renderChart, 100);
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
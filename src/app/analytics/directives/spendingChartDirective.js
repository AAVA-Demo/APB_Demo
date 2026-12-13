(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          type: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="300"></canvas>',
        link: function(scope, element, attrs) {
          scope.chartId = 'chart-' + Math.random().toString(36).substr(2, 9);
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const canvas = element.find('canvas')[0];
              const ctx = canvas.getContext('2d');
              if (chart) {
                chart.destroy();
              }
              if (scope.type === 'pie') {
                chart = new Chart(ctx, {
                  type: 'pie',
                  data: {
                    labels: newData.map(function(d) { return d.category; }),
                    datasets: [{
                      data: newData.map(function(d) { return d.totalAmount; }),
                      backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
                    }]
                  },
                  options: {
                    responsive: true,
                    maintainAspectRatio: false
                  }
                });
              } else if (scope.type === 'line') {
                chart = new Chart(ctx, {
                  type: 'line',
                  data: {
                    labels: newData.map(function(d) { return d.month; }),
                    datasets: [{
                      label: 'Monthly Spend',
                      data: newData.map(function(d) { return d.totalSpend; }),
                      borderColor: '#36A2EB',
                      fill: false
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
          }, true);
        }
      };
    }]);
})();
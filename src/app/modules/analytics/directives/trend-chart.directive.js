(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('trendChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const ctx = element.find('canvas')[0].getContext('2d');
              new Chart(ctx, {
                type: 'line',
                data: {
                  labels: newData.map(d => d.month),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: newData.map(d => d.totalSpend),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{ticks: {beginAtZero: true}}]
                  },
                  title: {display: true, text: 'Monthly Spending Trends'}
                }
              });
            }
          });
        }
      };
    });
})();
(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .directive('cardSpendChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="cardSpendChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              const ctx = element.find('canvas')[0].getContext('2d');
              new Chart(ctx, {
                type: 'bar',
                data: {
                  labels: newData.map(d => d.cardNumber),
                  datasets: [{
                    label: 'Total Spend',
                    data: newData.map(d => d.totalSpend),
                    backgroundColor: '#4BC0C0'
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{ticks: {beginAtZero: true}}]
                  },
                  title: {display: true, text: 'Card-wise Spending'}
                }
              });
            }
          });
        }
      };
    });
})();
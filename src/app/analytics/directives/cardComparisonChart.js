(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('cardComparisonChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="cardComparisonChart"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (!newData) return;
            const ctx = element.find('canvas')[0].getContext('2d');
            if (chart) chart.destroy();
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: newData.labels,
                datasets: [{
                  label: 'Total Spend by Card',
                  data: newData.values,
                  backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true,
                      callback: function(value) {
                        return '$' + value.toFixed(2);
                      }
                    }
                  }]
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem) {
                      return 'Spend: $' + tooltipItem.yLabel.toFixed(2);
                    }
                  }
                }
              }
            });
          });
        }
      };
    }]);
})();
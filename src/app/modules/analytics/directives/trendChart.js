(function() {
  'use strict';
  angular.module('analytics')
    .directive('trendChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div><canvas id="trendChart" width="400" height="200"></canvas></div>',
        link: function(scope, element) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart;

          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              renderChart(newData);
            }
          });

          function renderChart(data) {
            var labels = data.map(function(item) { return item.month; });
            var values = data.map(function(item) { return item.totalSpend; });

            if (chart) {
              chart.destroy();
            }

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
                maintainAspectRatio: true,
                scales: {
                  yAxes: [{
                    ticks: {
                      beginAtZero: true
                    }
                  }]
                },
                onClick: function(event, elements) {
                  if (elements.length > 0) {
                    var index = elements[0]._index;
                    console.log('Clicked month:', labels[index]);
                  }
                }
              }
            });
          }
        }
      };
    });
})();
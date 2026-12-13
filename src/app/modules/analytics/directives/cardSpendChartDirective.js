(function() {
  'use strict';
  angular.module('analyticsModule').directive('cardSpendChart', ['AnalyticsService', function(AnalyticsService) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="cardSpendChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        var canvas = element.find('canvas')[0];
        var ctx = canvas.getContext('2d');
        var chart = null;
        scope.$watch('data', function(newData) {
          if (newData && newData.length) {
            var labels = newData.map(function(item) { return item.cardName; });
            var values = newData.map(function(item) { return item.totalSpend; });
            if (chart) {
              chart.destroy();
            }
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Card-Wise Spend',
                  data: values,
                  backgroundColor: '#FF6384'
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
                },
                title: {
                  display: true,
                  text: 'Card-Wise Spend Analysis'
                }
              }
            });
          }
        });
        scope.$on('$destroy', function() {
          if (chart) {
            chart.destroy();
          }
        });
      }
    };
  }]);
})();
(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('cardComparisonChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="cardChart" width="400" height="200"></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart;
          scope.$watch('data', function(newData) {
            if (!newData || newData.length === 0) return;
            if (chart) chart.destroy();
            var labels = newData.map(function(d) { return d.cardName; });
            var values = newData.map(function(d) { return d.totalSpend; });
            chart = new Chart(ctx, {
              type: 'bar',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Total Spend by Card',
                  data: values,
                  backgroundColor: 'rgba(54, 162, 235, 0.5)',
                  borderColor: 'rgb(54, 162, 235)',
                  borderWidth: 1
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true
                  }
                }
              }
            });
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
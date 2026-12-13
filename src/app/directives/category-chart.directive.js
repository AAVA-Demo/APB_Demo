(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('categoryChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var canvas = element.find('canvas')[0];
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || newData.length === 0) return;
            var labels = newData.map(function(d) { return d.category; });
            var values = newData.map(function(d) { return d.totalSpent; });
            var colors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6', '#1abc9c', '#34495e', '#e67e22', '#95a5a6'];
            if (chart) chart.destroy();
            chart = new Chart(canvas, {
              type: 'pie',
              data: {
                labels: labels,
                datasets: [{
                  data: values,
                  backgroundColor: colors
                }]
              },
              options: {
                responsive: true,
                maintainAspectRatio: true,
                legend: { position: 'bottom' },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index];
                      var value = data.datasets[0].data[tooltipItem.index];
                      var percentage = newData[tooltipItem.index].percentage;
                      return label + ': $' + value.toFixed(2) + ' (' + percentage + '%)';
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
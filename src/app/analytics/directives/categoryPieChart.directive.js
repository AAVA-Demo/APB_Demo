(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('categoryPieChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="categoryChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var canvas = element.find('canvas')[0];
          var ctx = canvas.getContext('2d');
          var chart = null;
          var colors = [
            'rgba(255, 99, 132, 0.8)',
            'rgba(54, 162, 235, 0.8)',
            'rgba(255, 206, 86, 0.8)',
            'rgba(75, 192, 192, 0.8)',
            'rgba(153, 102, 255, 0.8)',
            'rgba(255, 159, 64, 0.8)',
            'rgba(199, 199, 199, 0.8)',
            'rgba(83, 102, 255, 0.8)',
            'rgba(255, 99, 255, 0.8)'
          ];
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              var labels = newData.map(function(item) { return item.category; });
              var values = newData.map(function(item) { return item.totalAmount; });
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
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
                  maintainAspectRatio: false,
                  legend: {
                    position: 'right'
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem, data) {
                        var label = data.labels[tooltipItem.index] || '';
                        var value = data.datasets[0].data[tooltipItem.index];
                        return label + ': ₹' + value.toLocaleString();
                      }
                    }
                  }
                }
              });
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();
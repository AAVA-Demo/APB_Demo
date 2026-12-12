(function() {
  'use strict';
  angular.module('analyticsModule')
    .directive('spendingChart', [spendingChart]);
  function spendingChart() {
    return {
      restrict: 'E',
      scope: {
        chartData: '=',
        onSelect: '&'
      },
      template: '<canvas id="spendingChartCanvas" width="400" height="200"></canvas>',
      link: function(scope, element, attrs) {
        var ctx = element.find('canvas')[0].getContext('2d');
        var chartInstance = null;
        scope.$watch('chartData', function(newData) {
          if (newData) {
            if (chartInstance) {
              chartInstance.destroy();
            }
            chartInstance = new Chart(ctx, {
              type: 'pie',
              data: newData,
              options: {
                responsive: true,
                maintainAspectRatio: true,
                onClick: function(evt, item) {
                  if (item && item.length > 0) {
                    var index = item[0]._index;
                    var category = newData.labels[index];
                    scope.$apply(function() {
                      scope.onSelect({ category: { category: category } });
                    });
                  }
                },
                legend: {
                  display: true,
                  position: 'right'
                },
                tooltips: {
                  callbacks: {
                    label: function(tooltipItem, data) {
                      var label = data.labels[tooltipItem.index] || '';
                      var value = data.datasets[0].data[tooltipItem.index];
                      return label + ': $' + value.toFixed(2);
                    }
                  }
                }
              }
            });
          }
        });
        scope.$on('$destroy', function() {
          if (chartInstance) {
            chartInstance.destroy();
          }
        });
      }
    };
  }
})();
(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '=',
          type: '@',
          labels: '='
        },
        template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart;
          scope.$watchGroup(['data', 'labels'], function(newVals) {
            if (newVals[0] && newVals[1]) {
              if (chart) chart.destroy();
              var chartType = scope.type || 'bar';
              chart = new Chart(ctx, {
                type: chartType,
                data: {
                  labels: scope.labels,
                  datasets: [{
                    label: 'Spending',
                    data: scope.data,
                    backgroundColor: 'rgba(54, 162, 235, 0.6)',
                    borderColor: 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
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
                  },
                  onClick: function(evt, item) {
                    if (item.length > 0) {
                      var index = item[0]._index;
                      scope.$apply(function() {
                        scope.$emit('chartClick', {index: index, label: scope.labels[index]});
                      });
                    }
                  }
                }
              });
            }
          });
          scope.$on('$destroy', function() {
            if (chart) chart.destroy();
          });
        }
      };
    }]);
})();
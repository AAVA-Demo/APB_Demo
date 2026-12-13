(function() {
  'use strict';
  angular.module('creditCardApp').directive('cardSpendTrend', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        trendData: '='
      },
      template: '<div><h4>Monthly Spend Trend</h4><canvas id="trendChart" width="400" height="200"></canvas></div>',
      link: function(scope, element) {
        var chart = null;
        scope.$watch('trendData', function(newData) {
          if (newData && newData.monthlyData) {
            $timeout(function() {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var labels = newData.monthlyData.map(function(d) { return d.month; });
              var data = newData.monthlyData.map(function(d) { return d.spend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: data,
                    borderColor: 'rgb(75, 192, 192)',
                    tension: 0.1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false
                }
              });
            }, 100);
          }
        });
      }
    };
  }]);
})();
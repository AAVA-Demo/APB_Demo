(function() {
  'use strict';
  angular.module('app.analytics').directive('spendingChart', [function() {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="spendingChart" width="400" height="200"></canvas>',
      link: function(scope, element) {
        scope.$watch('data', function(newData) {
          if (newData && newData.length > 0) {
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = newData.map(function(d) { return d.month; });
            var amounts = newData.map(function(d) { return d.amount; });
            new Chart(ctx, {
              type: 'line',
              data: {
                labels: labels,
                datasets: [{
                  label: 'Monthly Spend',
                  data: amounts,
                  borderColor: '#007bff',
                  backgroundColor: 'rgba(0, 123, 255, 0.1)',
                  fill: true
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
                        return '₹' + value.toLocaleString('en-IN');
                      }
                    }
                  }]
                }
              }
            });
          }
        });
      }
    };
  }]);
})();
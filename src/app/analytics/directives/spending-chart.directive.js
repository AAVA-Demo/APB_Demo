(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .directive('spendingChart', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<div class="panel panel-default">' +
                  '  <div class="panel-heading">Monthly Spend Trend</div>' +
                  '  <div class="panel-body">' +
                  '    <canvas id="spendingTrendChart" width="400" height="150"></canvas>' +
                  '  </div>' +
                  '</div>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (!newData || !newData.length) return;
            var ctx = element.find('canvas')[0].getContext('2d');
            var labels = newData.map(function(item) { return item.month; });
            var values = newData.map(function(item) { return item.totalSpend; });
            if (chart) {
              chart.data.labels = labels;
              chart.data.datasets[0].data = values;
              chart.update();
            } else {
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: values,
                    borderColor: 'rgb(75, 192, 192)',
                    backgroundColor: 'rgba(75, 192, 192, 0.2)',
                    tension: 0.1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: true,
                  scales: {
                    yAxes: [{
                      ticks: {
                        beginAtZero: true,
                        callback: function(value) {
                          return '$' + value.toLocaleString();
                        }
                      }
                    }]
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
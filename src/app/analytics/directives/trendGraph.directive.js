(function() {
  'use strict';
  angular.module('analytics.module')
    .directive('trendGraph', [function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendGraph" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.monthlyTrends) {
              const ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              const labels = newData.monthlyTrends.map(trend => trend.month);
              const spendData = newData.monthlyTrends.map(trend => trend.totalSpend);
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: spendData,
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true,
                    tension: 0.4
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  scales: {
                    yAxes: [{
                      ticks: { beginAtZero: true }
                    }]
                  },
                  title: { display: true, text: 'Monthly Spend Trends' }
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
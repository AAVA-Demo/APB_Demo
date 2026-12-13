(function() {
  'use strict';
  angular.module('spendingAnalytics.module')
    .directive('trendChart', ['$timeout', function($timeout) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          let chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              $timeout(function() {
                const ctx = element.find('canvas')[0].getContext('2d');
                if (chart) chart.destroy();
                const labels = newData.map(d => d.month);
                const spendData = newData.map(d => d.totalSpend);
                chart = new Chart(ctx, {
                  type: 'bar',
                  data: {
                    labels: labels,
                    datasets: [{
                      label: 'Monthly Spend Trend',
                      data: spendData,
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
                        ticks: { beginAtZero: true }
                      }]
                    }
                  }
                });
              }, 100);
            }
          });
        }
      };
    }]);
})();
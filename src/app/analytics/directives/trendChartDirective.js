(function() {
  'use strict';
  angular.module('analyticsModule').directive('trendChart', ['$timeout', function($timeout) {
    return {
      restrict: 'E',
      scope: {
        data: '='
      },
      template: '<canvas id="trendChart" width="400" height="300"></canvas>',
      link: function(scope, element) {
        let chart = null;
        scope.$watch('data', (newData) => {
          if (newData && newData.length > 0) {
            $timeout(() => {
              const ctx = element.find('canvas')[0].getContext('2d');
              if (chart) chart.destroy();
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: newData.map(d => d.month),
                  datasets: [{
                    label: 'Monthly Spend',
                    data: newData.map(d => d.totalSpend),
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    fill: true
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  title: {
                    display: true,
                    text: 'Monthly Spend Trends'
                  },
                  scales: {
                    yAxes: [{
                      ticks: {
                        callback: function(value) {
                          return '₹' + value.toLocaleString('en-IN');
                        }
                      }
                    }]
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem) {
                        return 'Spend: ₹' + tooltipItem.yLabel.toLocaleString('en-IN');
                      }
                    }
                  }
                }
              });
            }, 100);
          }
        });
        scope.$on('$destroy', () => {
          if (chart) chart.destroy();
        });
      }
    };
  }]);
})();
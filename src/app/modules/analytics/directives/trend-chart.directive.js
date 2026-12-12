(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .directive('trendChart', ['AnalyticsService', function(AnalyticsService) {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var ctx = element.find('canvas')[0].getContext('2d');
          var chart;
          scope.$watch('data', function(newData) {
            if (newData && newData.monthlyTrends) {
              var labels = [];
              var amounts = [];
              newData.monthlyTrends.forEach(function(trend) {
                labels.push(trend.month);
                amounts.push(trend.totalSpend.toFixed(2));
              });
              if (chart) {
                chart.destroy();
              }
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: amounts,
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
                      ticks: {
                        beginAtZero: true,
                        callback: function(value) {
                          return '₹' + parseFloat(value).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
                        }
                      }
                    }]
                  },
                  tooltips: {
                    callbacks: {
                      label: function(tooltipItem, data) {
                        var label = data.datasets[tooltipItem.datasetIndex].label || '';
                        return label + ': ₹' + parseFloat(tooltipItem.yLabel).toLocaleString('en-IN', {minimumFractionDigits: 2, maximumFractionDigits: 2});
                      }
                    }
                  }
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
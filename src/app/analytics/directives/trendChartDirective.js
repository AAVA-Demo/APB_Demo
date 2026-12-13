(function() {
  'use strict';
  angular.module('analytics')
    .directive('trendChart', function() {
      return {
        restrict: 'E',
        scope: {
          data: '='
        },
        template: '<canvas id="trendChart" width="400" height="300"></canvas>',
        link: function(scope, element) {
          var chart = null;
          scope.$watch('data', function(newData) {
            if (newData && newData.length > 0) {
              var ctx = element.find('canvas')[0].getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var labels = newData.map(function(d) { return d.month; });
              var values = newData.map(function(d) { return d.totalSpend; });
              chart = new Chart(ctx, {
                type: 'line',
                data: {
                  labels: labels,
                  datasets: [{
                    label: 'Monthly Spend',
                    data: values,
                    borderColor: '#36A2EB',
                    backgroundColor: 'rgba(54, 162, 235, 0.2)',
                    tension: 0.4
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  plugins: {
                    legend: { display: true },
                    title: { display: true, text: 'Monthly Spend Trend (Last 12 Months)' }
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                      ticks: {
                        callback: function(value) { return '₹' + value.toLocaleString('en-IN'); }
                      }
                    }
                  }
                }
              });
            }
          });
        }
      };
    });
})();
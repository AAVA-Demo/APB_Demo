(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('ChartConfigFactory', [function() {
      return {
        getPieChartConfig: function() {
          return {
            type: 'pie',
            options: {
              responsive: true,
              maintainAspectRatio: false,
              legend: {
                position: 'bottom'
              }
            }
          };
        },
        getLineChartConfig: function() {
          return {
            type: 'line',
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              }
            }
          };
        },
        getBarChartConfig: function() {
          return {
            type: 'bar',
            options: {
              responsive: true,
              maintainAspectRatio: false,
              scales: {
                yAxes: [{
                  ticks: {
                    beginAtZero: true
                  }
                }]
              }
            }
          };
        }
      };
    }]);
})();
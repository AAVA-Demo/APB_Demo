(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .directive('chartDirective', [function() {
      return {
        restrict: 'E',
        scope: {
          chartData: '=',
          chartId: '@'
        },
        template: '<canvas id="{{chartId}}" width="400" height="200"></canvas>',
        link: function(scope, element, attrs) {
          var chart = null;
          scope.$watch('chartData', function(newData) {
            if (newData && newData.labels && newData.data) {
              var ctx = document.getElementById(scope.chartId).getContext('2d');
              if (chart) {
                chart.destroy();
              }
              var config = {
                type: newData.type || 'bar',
                data: {
                  labels: newData.labels,
                  datasets: [{
                    label: 'Amount (₹)',
                    data: newData.data,
                    backgroundColor: newData.type === 'pie' ? [
                      '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
                      '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
                    ] : 'rgba(54, 162, 235, 0.6)',
                    borderColor: newData.type === 'pie' ? '#fff' : 'rgba(54, 162, 235, 1)',
                    borderWidth: 1
                  }]
                },
                options: {
                  responsive: true,
                  maintainAspectRatio: false,
                  legend: {display: newData.type === 'pie'},
                  scales: newData.type !== 'pie' ? {
                    yAxes: [{
                      ticks: {beginAtZero: true}
                    }]
                  } : {}
                }
              };
              chart = new Chart(ctx, config);
            }
          }, true);
          scope.$on('$destroy', function() {
            if (chart) {
              chart.destroy();
            }
          });
        }
      };
    }]);
})();
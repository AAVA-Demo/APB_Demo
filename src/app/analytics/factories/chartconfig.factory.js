(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('ChartConfigFactory', [function() {
      return {
        getCategoryColors: function() {
          return [
            { backgroundColor: '#FF6384' },
            { backgroundColor: '#36A2EB' },
            { backgroundColor: '#FFCE56' },
            { backgroundColor: '#4BC0C0' },
            { backgroundColor: '#9966FF' },
            { backgroundColor: '#FF9F40' },
            { backgroundColor: '#FF6384' },
            { backgroundColor: '#C9CBCF' },
            { backgroundColor: '#4BC0C0' }
          ];
        },
        getLineColors: function() {
          return [
            {
              backgroundColor: 'rgba(54, 162, 235, 0.2)',
              borderColor: 'rgba(54, 162, 235, 1)',
              pointBackgroundColor: 'rgba(54, 162, 235, 1)',
              pointBorderColor: '#fff',
              pointHoverBackgroundColor: '#fff',
              pointHoverBorderColor: 'rgba(54, 162, 235, 1)'
            }
          ];
        },
        getBarColors: function() {
          return [
            { backgroundColor: '#FF6384', borderColor: '#FF6384' },
            { backgroundColor: '#36A2EB', borderColor: '#36A2EB' },
            { backgroundColor: '#FFCE56', borderColor: '#FFCE56' },
            { backgroundColor: '#4BC0C0', borderColor: '#4BC0C0' },
            { backgroundColor: '#9966FF', borderColor: '#9966FF' }
          ];
        },
        getDoughnutOptions: function() {
          return {
            responsive: true,
            maintainAspectRatio: true,
            legend: { display: false },
            tooltips: {
              callbacks: {
                label: function(tooltipItem, data) {
                  const label = data.labels[tooltipItem.index] || '';
                  const value = data.datasets[0].data[tooltipItem.index];
                  return label + ': $' + value.toFixed(2);
                }
              }
            }
          };
        },
        getLineOptions: function() {
          return {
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
            },
            tooltips: {
              callbacks: {
                label: function(tooltipItem, data) {
                  return '$' + tooltipItem.yLabel.toFixed(2);
                }
              }
            }
          };
        },
        getBarOptions: function() {
          return {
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
            },
            tooltips: {
              callbacks: {
                label: function(tooltipItem, data) {
                  const label = data.datasets[tooltipItem.datasetIndex].label || '';
                  return label + ': $' + tooltipItem.yLabel.toFixed(2);
                }
              }
            }
          };
        }
      };
    }]);
})();
(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('ChartFactory', [function() {
      return {
        createCategoryChart: function(categories) {
          return {
            type: 'pie',
            data: {
              labels: categories.map(function(c) { return c.category; }),
              datasets: [{
                data: categories.map(function(c) { return c.amount; }),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            },
            options: {
              responsive: true,
              maintainAspectRatio: true,
              legend: { position: 'bottom' },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem, data) {
                    var label = data.labels[tooltipItem.index];
                    var value = data.datasets[0].data[tooltipItem.index];
                    return label + ': ₹' + value.toLocaleString();
                  }
                }
              }
            }
          };
        },
        createTrendChart: function(monthlyTrends) {
          return {
            type: 'line',
            data: {
              labels: monthlyTrends.map(function(t) { return t.month; }),
              datasets: [{
                label: 'Monthly Spend',
                data: monthlyTrends.map(function(t) { return t.totalSpend; }),
                borderColor: '#36A2EB',
                backgroundColor: 'rgba(54, 162, 235, 0.2)',
                fill: true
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
                      return '₹' + value.toLocaleString();
                    }
                  }
                }]
              },
              tooltips: {
                callbacks: {
                  label: function(tooltipItem) {
                    return 'Spend: ₹' + tooltipItem.yLabel.toLocaleString();
                  }
                }
              }
            }
          };
        }
      };
    }]);
})();
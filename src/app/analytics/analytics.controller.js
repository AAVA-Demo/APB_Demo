angular.module('analyticsModule', [])
  .controller('AnalyticsController', ['$scope', 'SpendingAnalyticsService', function($scope, SpendingAnalyticsService) {
    const vm = this;
    vm.categoryData = [];
    vm.monthlyTrends = [];
    vm.cardWiseSpend = [];
    vm.loading = true;
    vm.error = null;
    vm.chartConfig = {};
    function init() {
      SpendingAnalyticsService.getMockCategorySpending()
        .then(data => {
          vm.categoryData = data;
          vm.chartConfig.category = {
            type: 'pie',
            data: {
              labels: data.map(d => d.categoryName),
              datasets: [{
                data: data.map(d => d.totalAmount),
                backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
              }]
            },
            options: {responsive: true, maintainAspectRatio: false}
          };
        });
      SpendingAnalyticsService.getMockMonthlyTrends()
        .then(data => {
          vm.monthlyTrends = data;
          vm.chartConfig.monthly = {
            type: 'line',
            data: {
              labels: data.map(d => d.month),
              datasets: [{
                label: 'Monthly Spend',
                data: data.map(d => d.totalSpend),
                borderColor: '#36A2EB',
                fill: false
              }]
            },
            options: {responsive: true, maintainAspectRatio: false}
          };
        });
      SpendingAnalyticsService.getMockCardWiseSpend()
        .then(data => {
          vm.cardWiseSpend = data;
          vm.chartConfig.cardWise = {
            type: 'bar',
            data: {
              labels: data.map(d => d.cardName),
              datasets: [{
                label: 'Card-wise Spend',
                data: data.map(d => d.totalSpend),
                backgroundColor: '#FF6384'
              }]
            },
            options: {responsive: true, maintainAspectRatio: false}
          };
          vm.loading = false;
        })
        .catch(error => {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }
    init();
  }]);
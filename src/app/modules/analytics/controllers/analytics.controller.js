(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'TransactionService', 'TransactionCategorizationService', function($scope, $filter, TransactionService, TransactionCategorizationService) {
      var vm = this;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.cardWiseSpending = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCard = null;
      vm.chartData = {
        category: null,
        trend: null,
        cardWise: null
      };
      
      function loadAnalyticsData() {
        vm.loading = true;
        vm.error = null;
        TransactionCategorizationService.getMockCategorySpending()
          .then(function(categoryData) {
            vm.categoryData = categoryData;
            vm.chartData.category = prepareCategoryChartData(categoryData);
            return TransactionService.getMockMonthlyTrends();
          })
          .then(function(trendData) {
            vm.monthlyTrends = trendData;
            vm.chartData.trend = prepareTrendChartData(trendData);
            return TransactionService.getMockCardWiseSpending();
          })
          .then(function(cardData) {
            vm.cardWiseSpending = cardData;
            vm.chartData.cardWise = prepareCardWiseChartData(cardData);
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      
      function prepareCategoryChartData(data) {
        return {
          labels: data.map(function(item) { return item.category; }),
          datasets: [{
            data: data.map(function(item) { return item.amount; }),
            backgroundColor: [
              '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF',
              '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'
            ]
          }]
        };
      }
      
      function prepareTrendChartData(data) {
        return {
          labels: data.map(function(item) { return item.month; }),
          datasets: [{
            label: 'Monthly Spend',
            data: data.map(function(item) { return item.totalSpend; }),
            borderColor: '#36A2EB',
            backgroundColor: 'rgba(54, 162, 235, 0.2)',
            fill: true
          }]
        };
      }
      
      function prepareCardWiseChartData(data) {
        return {
          labels: data.map(function(item) { return item.cardName; }),
          datasets: [{
            label: 'Card-wise Spending',
            data: data.map(function(item) { return item.totalSpend; }),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56']
          }]
        };
      }
      
      vm.filterByCard = function(cardId) {
        vm.selectedCard = cardId;
        if (cardId) {
          TransactionService.getCardWiseSpending(cardId)
            .then(function(cardData) {
              vm.chartData.cardWise = prepareCardWiseChartData([cardData]);
            })
            .catch(function(error) {
              console.error('Card filter error:', error);
            });
        } else {
          loadAnalyticsData();
        }
      };
      
      loadAnalyticsData();
    }]);
})();
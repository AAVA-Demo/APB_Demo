(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', '$q', '$filter', 'AnalyticsService', function($scope, $q, $filter, AnalyticsService) {
      var vm = this;
      vm.monthlyData = [];
      vm.categoryData = [];
      vm.cardData = [];
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: null,
        endDate: null
      };
      vm.init = function() {
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - 12);
        vm.dateRange.startDate = $filter('date')(startDate, 'yyyy-MM-dd');
        vm.dateRange.endDate = $filter('date')(endDate, 'yyyy-MM-dd');
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        $q.all([
          AnalyticsService.getMonthlyTrends(vm.dateRange.startDate, vm.dateRange.endDate),
          AnalyticsService.getCategoryWiseSpend(vm.dateRange.startDate, vm.dateRange.endDate),
          AnalyticsService.getCardWiseSpend(vm.dateRange.startDate, vm.dateRange.endDate)
        ]).then(function(results) {
          vm.monthlyData = results[0];
          vm.categoryData = results[1];
          vm.cardData = results[2];
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics data.';
          vm.loading = false;
          vm.monthlyData = generateMockMonthlyData();
          vm.categoryData = generateMockCategoryData();
          vm.cardData = generateMockCardData();
        });
      };
      vm.updateDateRange = function(newStart, newEnd) {
        vm.dateRange.startDate = newStart;
        vm.dateRange.endDate = newEnd;
        vm.loadAnalytics();
      };
      function generateMockMonthlyData() {
        var data = [];
        for (var i = 11; i >= 0; i--) {
          var date = new Date();
          date.setMonth(date.getMonth() - i);
          var month = $filter('date')(date, 'yyyy-MM');
          data.push({
            month: month,
            totalSpend: Math.floor(Math.random() * 30000) + 10000,
            cardBreakdown: [
              {cardId: 'card1', amount: Math.floor(Math.random() * 15000) + 3000},
              {cardId: 'card2', amount: Math.floor(Math.random() * 10000) + 2000},
              {cardId: 'card3', amount: Math.floor(Math.random() * 12000) + 2500}
            ]
          });
        }
        return data;
      }
      function generateMockCategoryData() {
        var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        var total = 0;
        var data = categories.map(function(cat) {
          var amount = Math.floor(Math.random() * 15000) + 1000;
          total += amount;
          return {
            category: cat,
            amount: amount,
            percentage: 0,
            transactionCount: Math.floor(Math.random() * 50) + 5
          };
        });
        data.forEach(function(item) {
          item.percentage = (item.amount / total) * 100;
        });
        return data;
      }
      function generateMockCardData() {
        return [
          {
            cardId: 'card1',
            cardName: 'Visa Platinum',
            totalSpend: 85000,
            categoryBreakdown: generateMockCategoryData()
          },
          {
            cardId: 'card2',
            cardName: 'Mastercard Gold',
            totalSpend: 52000,
            categoryBreakdown: generateMockCategoryData()
          },
          {
            cardId: 'card3',
            cardName: 'Amex Blue',
            totalSpend: 68000,
            categoryBreakdown: generateMockCategoryData()
          }
        ];
      }
      vm.init();
    }]);
})();
(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('SpendingInsightsController', ['$scope', function($scope) {
      var vm = this;
      vm.insights = [];
      $scope.$watch('vm.categorySpends', function(newVal) {
        if (newVal && newVal.length) {
          vm.insights = generateInsights(newVal);
        }
      });
      function generateInsights(categorySpends) {
        var insights = [];
        var topCategory = categorySpends.reduce(function(max, cat) {
          return cat.totalSpend > max.totalSpend ? cat : max;
        }, categorySpends[0]);
        if (topCategory) {
          insights.push('Your highest spending category is ' + topCategory.category + ' with ₹' + topCategory.totalSpend.toFixed(2));
        }
        return insights;
      }
    }]);
})();
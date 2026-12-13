(function() {
  'use strict';
  angular.module('creditCard.analytics').controller('AnalyticsController', ['AnalyticsService', function(AnalyticsService) {
    var vm = this;
    vm.categoryData = null;
    vm.monthlyTrends = null;
    vm.loading = true;
    vm.init = function() {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics('USER001')
        .then(function(data) {
          vm.categoryData = data.categorySpending;
          vm.monthlyTrends = data.monthlyTrends;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.loading = false;
        });
    };
    vm.init();
  }]);
})();
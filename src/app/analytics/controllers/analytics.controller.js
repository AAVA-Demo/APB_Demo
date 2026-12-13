(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['SpendingAnalyticsService', '$scope', '$filter'];
  function AnalyticsController(SpendingAnalyticsService, $scope, $filter) {
    var vm = this;
    vm.analytics = null;
    vm.loading = true;
    vm.selectedCategory = null;
    vm.dateRange = null;
    vm.loadAnalytics = function() {
      vm.loading = true;
      SpendingAnalyticsService.getCategorySpending(vm.dateRange)
        .then(function(data) {
          vm.analytics = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.loading = false;
        });
    };
    vm.selectCategory = function(category) {
      vm.selectedCategory = category;
    };
    vm.loadAnalytics();
  }
})();
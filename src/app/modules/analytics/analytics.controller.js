(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', AnalyticsController);
  AnalyticsController.$inject = ['DataAggregationService', '$scope', '$filter'];
  function AnalyticsController(DataAggregationService, $scope, $filter) {
    var vm = this;
    vm.analytics = null;
    vm.loading = true;
    vm.error = null;
    vm.selectedPeriod = '12months';
    vm.changePeriod = changePeriod;
    function loadAnalytics() {
      vm.loading = true;
      DataAggregationService.getAnalyticsData(vm.selectedPeriod)
        .then(function(data) {
          vm.analytics = data;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }
    function changePeriod() {
      loadAnalytics();
    }
    loadAnalytics();
  }
})();
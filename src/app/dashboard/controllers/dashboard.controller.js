(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('DashboardController', ['CreditCardService', '$scope', DashboardController]);
  function DashboardController(CreditCardService, $scope) {
    var vm = this;
    vm.summary = null;
    vm.loading = true;
    vm.error = null;
    activate();
    function activate() {
      CreditCardService.getDashboardSummary().then(function(data) {
        vm.summary = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Unable to load dashboard data';
        vm.loading = false;
      });
    }
  }
  DashboardController.$inject = ['CreditCardService', '$scope'];
})();
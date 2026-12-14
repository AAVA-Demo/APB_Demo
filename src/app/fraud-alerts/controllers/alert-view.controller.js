(function() {
  'use strict';
  angular.module('fraudAlertApp').controller('AlertViewController', ['AlertService', '$scope', '$filter', function(AlertService, $scope, $filter) {
    var vm = this;
    vm.alerts = [];
    vm.loading = true;
    vm.init = function() {
      var customerId = 'CUST-12345';
      AlertService.getActiveAlerts(customerId).then(function(alerts) {
        vm.alerts = alerts;
        vm.loading = false;
      }).catch(function(error) {
        vm.loading = false;
        vm.error = 'Failed to load alerts';
      });
    };
    vm.init();
  }]);
})();
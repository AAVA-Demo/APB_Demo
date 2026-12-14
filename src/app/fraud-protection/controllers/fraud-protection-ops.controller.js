(function() {
  'use strict';
  angular.module('fraudAlertApp').controller('FraudProtectionOpsController', ['FraudCaseService', '$scope', '$filter', '$interval', function(FraudCaseService, $scope, $filter, $interval) {
    var vm = this;
    vm.cases = [];
    vm.loading = true;
    vm.init = function() {
      vm.loadCases();
      $interval(function() {
        vm.loadCases();
      }, 30000);
    };
    vm.loadCases = function() {
      FraudCaseService.getAllCases().then(function(cases) {
        vm.cases = cases;
        vm.loading = false;
      }).catch(function(error) {
        vm.loading = false;
        vm.error = 'Failed to load fraud cases';
      });
    };
    vm.init();
  }]);
})();
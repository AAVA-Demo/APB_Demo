(function() {
  'use strict';
  angular.module('fraudAlertApp').controller('RiskConfigController', ['ConfigService', '$scope', function(ConfigService, $scope) {
    var vm = this;
    vm.thresholds = {low: 25, medium: 50, high: 75};
    vm.init = function() {
      ConfigService.getThresholds().then(function(thresholds) {
        vm.thresholds = thresholds;
      });
    };
    vm.saveThresholds = function() {
      ConfigService.updateThresholds(vm.thresholds).then(function(updated) {
        vm.message = 'Thresholds updated successfully';
      }).catch(function(error) {
        vm.error = 'Failed to update thresholds';
      });
    };
    vm.init();
  }]);
})();
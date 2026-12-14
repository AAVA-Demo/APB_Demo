(function() {
  'use strict';
  angular.module('fraudAlertApp').controller('FraudOpsController', ['RiskScoringService', 'FraudAlertService', 'AuditService', '$scope', '$filter', '$interval', function(RiskScoringService, FraudAlertService, AuditService, $scope, $filter, $interval) {
    var vm = this;
    vm.metrics = {totalTransactions: 0, alertsTriggered: 0, highRiskCount: 0, modelVersion: 'v1.0'};
    vm.init = function() {
      vm.loadMetrics();
      $interval(function() {
        vm.loadMetrics();
      }, 30000);
    };
    vm.loadMetrics = function() {
      FraudAlertService.getAlertMetrics().then(function(metrics) {
        vm.metrics = metrics;
      }).catch(function(error) {
        console.error('Failed to load metrics', error);
      });
      RiskScoringService.getModelVersion().then(function(version) {
        vm.metrics.modelVersion = version;
      });
    };
    vm.init();
  }]);
})();
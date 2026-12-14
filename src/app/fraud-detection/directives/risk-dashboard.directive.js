(function() {
  'use strict';
  angular.module('fraudAlertApp').directive('riskDashboard', ['FraudAlertService', function(FraudAlertService) {
    return {
      restrict: 'A',
      template: '<div class="dashboard-metric"><h4>Risk Detection Metrics</h4><div><strong>Total Transactions:</strong> {{metrics.totalTransactions}}</div><div><strong>Alerts Triggered:</strong> {{metrics.alertsTriggered}}</div><div><strong>High Risk Count:</strong> {{metrics.highRiskCount}}</div><div><strong>Model Version:</strong> {{metrics.modelVersion}}</div></div>',
      controller: ['$scope', '$interval', 'FraudAlertService', 'RiskScoringService', function($scope, $interval, FraudAlertService, RiskScoringService) {
        $scope.metrics = {totalTransactions: 0, alertsTriggered: 0, highRiskCount: 0, modelVersion: 'v1.0'};
        var loadMetrics = function() {
          FraudAlertService.getAlertMetrics().then(function(metrics) {
            $scope.metrics = metrics;
          });
          RiskScoringService.getModelVersion().then(function(version) {
            $scope.metrics.modelVersion = version;
          });
        };
        loadMetrics();
        $interval(loadMetrics, 30000);
      }]
    };
  }]);
})();
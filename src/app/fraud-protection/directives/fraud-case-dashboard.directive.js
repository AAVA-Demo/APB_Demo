(function() {
  'use strict';
  angular.module('fraudAlertApp').directive('fraudCaseDashboard', ['FraudCaseService', function(FraudCaseService) {
    return {
      restrict: 'A',
      template: '<div class="dashboard-metric"><h4>Fraud Case Management</h4><div ng-if="loading">Loading cases...</div><div ng-if="error" class="alert alert-danger">{{error}}</div><table class="table table-striped" ng-if="!loading && cases.length > 0"><thead><tr><th>Case ID</th><th>Transaction ID</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead><tbody><tr ng-repeat="case in cases"><td>{{case.caseId}}</td><td>{{case.transactionId}}</td><td><span class="case-status" ng-class="{\'status-created\': case.status === \'CREATED\', \'status-protected\': case.status === \'PROTECTED\', \'status-in-progress\': case.status === \'PROTECTION_IN_PROGRESS\'}">{{case.status}}</span></td><td>{{case.createdAt | date:"short"}}</td><td><button class="btn btn-sm btn-info" ng-click="viewCase(case.caseId)">View</button></td></tr></tbody></table><div ng-if="!loading && cases.length === 0">No fraud cases found</div></div>',
      controller: ['$scope', '$interval', 'FraudCaseService', function($scope, $interval, FraudCaseService) {
        $scope.cases = [];
        $scope.loading = true;
        var loadCases = function() {
          FraudCaseService.getAllCases().then(function(cases) {
            $scope.cases = cases;
            $scope.loading = false;
          }).catch(function(error) {
            $scope.loading = false;
            $scope.error = 'Failed to load fraud cases';
          });
        };
        $scope.viewCase = function(caseId) {
          FraudCaseService.getCaseStatus(caseId).then(function(caseDetails) {
            alert('Case Details: ' + JSON.stringify(caseDetails, null, 2));
          });
        };
        loadCases();
        $interval(loadCases, 30000);
      }]
    };
  }]);
})();
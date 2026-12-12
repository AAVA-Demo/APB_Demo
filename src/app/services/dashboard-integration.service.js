angular.module('creditCardApp').service('dashboardIntegrationService', ['$rootScope', function($rootScope) {
this.publishMetrics = function(metrics) {
$rootScope.$broadcast('dashboardMetricsUpdated', metrics);
};
this.subscribeToMetrics = function(scope, callback) {
scope.$on('dashboardMetricsUpdated', function(event, metrics) {
callback(metrics);
});
};
}]);
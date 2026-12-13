(function() {
'use strict';
angular.module('app.analytics').controller('AnalyticsController', ['$scope', '$timeout', 'AnalyticsService', function($scope, $timeout, AnalyticsService) {
const vm = this;
vm.analytics = {};
vm.loading = true;
vm.error = null;
vm.dateRange = {start: null, end: null};
const loadAnalytics = function() {
vm.loading = true;
vm.error = null;
AnalyticsService.getSpendingAnalytics(vm.dateRange).then(data => {
vm.analytics = data;
vm.loading = false;
$scope.$apply();
}).catch(err => {
vm.error = 'Failed to load analytics data. Please try again.';
vm.loading = false;
$scope.$apply();
});
};
vm.applyDateFilter = function() {
$timeout(() => {
loadAnalytics();
}, 300);
};
loadAnalytics();
}]);
})();
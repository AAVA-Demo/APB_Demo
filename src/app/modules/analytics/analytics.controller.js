(function() {
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController', ['$scope', 'AnalyticsService', 'NotificationService', function($scope, AnalyticsService, NotificationService) {
const vm = this;
vm.analytics = null;
vm.loading = true;
vm.dateRange = {startDate: null, endDate: null};
vm.selectedCards = [];
vm.loadAnalytics = function() {
vm.loading = true;
AnalyticsService.getSpendingAnalytics(vm.dateRange, vm.selectedCards).then(data => {
vm.analytics = data;
vm.loading = false;
$scope.$broadcast('analyticsDataUpdated', data);
}).catch(err => {
NotificationService.showError('Failed to load analytics data');
vm.loading = false;
});
};
vm.loadAnalytics();
}]);
})();
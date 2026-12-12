(function() {
'use strict';
angular.module('creditCardDashboard').controller('DashboardController', ['$scope', 'DashboardService', 'NotificationService', function($scope, DashboardService, NotificationService) {
const vm = this;
vm.kpis = null;
vm.loading = true;
const init = () => {
DashboardService.getKPIs().then(data => {
vm.kpis = data;
vm.loading = false;
}).catch(err => {
NotificationService.showError('Failed to load dashboard data');
vm.loading = false;
});
};
init();
}]);
})();
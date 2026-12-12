angular.module('creditCardDashboard').controller('DashboardController', ['dataAggregationService', '$scope', function(dataAggregationService, $scope) {
const vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.refresh = function() {
vm.loading = true;
vm.error = null;
dataAggregationService.fetchCreditCardData().then(function(data) {
vm.kpis = data.kpis;
vm.cards = data.cards;
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load dashboard data';
vm.loading = false;
$scope.$apply();
});
};
vm.refresh();
}]);
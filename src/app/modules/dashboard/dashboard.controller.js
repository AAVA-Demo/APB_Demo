(function() {
'use strict';
angular.module('creditCardDashboard').controller('DashboardController', ['$scope', 'CreditCardService', 'DataAggregationFactory', function($scope, CreditCardService, DataAggregationFactory) {
var vm = this;
vm.kpis = {};
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.refresh = function() {
vm.loading = true;
vm.error = null;
CreditCardService.clearCache();
loadDashboard();
};
function loadDashboard() {
CreditCardService.getAllCards().then(function(cards) {
vm.cards = cards;
vm.kpis = DataAggregationFactory.calculateKPIs(cards);
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load dashboard data. Please try again.';
vm.loading = false;
$scope.$apply();
});
}
loadDashboard();
}]);
})();
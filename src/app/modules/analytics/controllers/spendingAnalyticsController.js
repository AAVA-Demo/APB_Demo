(function() {
'use strict';
angular.module('creditCardApp').controller('spendingAnalyticsController', ['$scope', '$filter', 'transactionService', 'cardService', function($scope, $filter, transactionService, cardService) {
const vm = this;
vm.categoryData = [];
vm.trendData = [];
vm.cards = [];
vm.selectedCardId = null;
vm.loading = true;
vm.error = null;
vm.filterByCard = function(cardId) {
vm.selectedCardId = cardId;
loadAnalytics();
};
function loadAnalytics() {
vm.loading = true;
const categoryPromise = transactionService.getCategorizedSpending(vm.selectedCardId);
const trendPromise = transactionService.getMonthlyTrends(vm.selectedCardId);
Promise.all([categoryPromise, trendPromise]).then(function(results) {
vm.categoryData = results[0];
vm.trendData = results[1];
vm.loading = false;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load analytics data.';
vm.loading = false;
$scope.$apply();
});
}
cardService.getAllCards().then(function(data) {
vm.cards = data;
$scope.$apply();
});
loadAnalytics();
}]);
})();
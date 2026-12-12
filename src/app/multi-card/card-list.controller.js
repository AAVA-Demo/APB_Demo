angular.module('multiCardManagement').controller('CardListController', ['cardManagementService', '$scope', function(cardManagementService, $scope) {
const vm = this;
vm.cards = [];
vm.filteredCards = [];
vm.loading = true;
vm.error = null;
vm.filterCriteria = {};
vm.sortBy = 'monthlySpend';
vm.loadCards = function() {
vm.loading = true;
vm.error = null;
cardManagementService.fetchUserCards().then(function(cards) {
vm.cards = cards;
vm.applyFilters();
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load credit cards';
vm.loading = false;
$scope.$apply();
});
};
vm.applyFilters = function() {
let filtered = cardManagementService.filterCards(vm.cards, vm.filterCriteria);
vm.filteredCards = cardManagementService.sortCards(filtered, vm.sortBy);
};
vm.setSortBy = function(sortField) {
vm.sortBy = sortField;
vm.applyFilters();
};
vm.loadCards();
}]);
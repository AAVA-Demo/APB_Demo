(function() {
'use strict';
angular.module('cardManagementModule').controller('CardManagementController', ['$scope', '$filter', 'UserProfileService', 'CardDataService', 'CardComparatorFactory', function($scope, $filter, UserProfileService, CardDataService, CardComparatorFactory) {
const vm = this;
vm.cards = [];
vm.loading = true;
vm.error = null;
vm.sortBy = 'cardId';
vm.filterText = '';
const loadCards = function() {
UserProfileService.getUserProfile().then(function(profile) {
const cardPromises = profile.cardIds.map(cardId => CardDataService.getCardDetails(cardId));
return Promise.all(cardPromises);
}).then(function(cards) {
vm.cards = cards;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load card data';
vm.loading = false;
$scope.$apply();
});
};
loadCards();
vm.sortCards = function(field) {
vm.sortBy = field;
vm.cards = CardComparatorFactory.sortCards(vm.cards, field);
};
vm.getFilteredCards = function() {
if (!vm.filterText) {
return vm.cards;
}
return $filter('filter')(vm.cards, vm.filterText);
};
}]);
})();
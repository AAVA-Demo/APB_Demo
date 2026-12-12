(function() {
'use strict';
angular.module('cardManagement')
.controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardManagementService', '$filter', function($scope, $routeParams, $location, CardManagementService, $filter) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.searchText = '';
vm.loading = true;
vm.error = null;
vm.init = function() {
if ($routeParams.cardId) {
vm.loadCardDetail($routeParams.cardId);
} else {
vm.loadCards();
}
};
vm.loadCards = function() {
CardManagementService.getUserCards().then(function(cards) {
vm.cards = cards;
$scope.cards = cards;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load credit cards. Please try again.';
vm.loading = false;
});
};
vm.loadCardDetail = function(cardId) {
CardManagementService.getCardById(cardId).then(function(card) {
vm.selectedCard = card;
$scope.selectedCard = card;
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load card details. Please try again.';
vm.loading = false;
});
};
vm.showCardDetail = function(cardId) {
$location.path('/cards/' + cardId);
};
vm.backToList = function() {
$location.path('/cards');
};
vm.getFilteredCards = function() {
return $filter('cardFilter')(vm.cards, vm.searchText);
};
vm.init();
}]);
})();
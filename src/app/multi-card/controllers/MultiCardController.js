(function() {
'use strict';
angular.module('multiCardModule').controller('MultiCardController', ['$scope', '$routeParams', '$location', 'CardManagementService', 'SpendAnalyticsService', 'AuthService', function($scope, $routeParams, $location, CardManagementService, SpendAnalyticsService, AuthService) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.selectedCardTrends = [];
vm.isLoading = true;
vm.errorMessage = null;
vm.onCardSelect = onCardSelect;
init();
function init() {
AuthService.validateUser()
.then(function(result) {
var userId = result.userId;
loadAllCards(userId);
if ($routeParams.cardId) {
loadCardDetails($routeParams.cardId);
}
})
.catch(function(error) {
vm.errorMessage = 'Authentication failed.';
vm.isLoading = false;
});
}
function loadAllCards(userId) {
vm.isLoading = true;
CardManagementService.getAllCards(userId)
.then(function(cards) {
vm.cards = cards;
vm.isLoading = false;
})
.catch(function(error) {
vm.errorMessage = 'Failed to load cards.';
vm.isLoading = false;
});
}
function onCardSelect(cardId) {
$location.path('/multi-card/' + cardId);
}
function loadCardDetails(cardId) {
vm.isLoading = true;
CardManagementService.getCardDetails(cardId)
.then(function(card) {
vm.selectedCard = card;
return SpendAnalyticsService.getMonthlyTrends(cardId);
})
.then(function(trends) {
vm.selectedCardTrends = trends;
vm.isLoading = false;
})
.catch(function(error) {
vm.errorMessage = 'Failed to load card details.';
vm.isLoading = false;
});
}
}]);
})();
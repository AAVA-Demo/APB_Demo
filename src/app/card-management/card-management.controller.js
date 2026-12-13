(function() {
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController', CardManagementController);
CardManagementController.$inject = ['$scope', 'UserProfileService', 'CardDataService', 'TransactionService', 'CardAnalyticsFactory', 'AuthService'];
function CardManagementController($scope, UserProfileService, CardDataService, TransactionService, CardAnalyticsFactory, AuthService) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.selectedCardAnalysis = null;
vm.loading = true;
vm.selectCard = selectCard;
vm.$onInit = init;
init();
function init() {
vm.loading = true;
var userId = AuthService.getUserId();
UserProfileService.getUserProfile(userId).then(function(profile) {
return CardDataService.getCardDetails(profile.cardIds);
}).then(function(cards) {
vm.cards = cards;
if (cards.length > 0) {
vm.selectedCard = cards[0];
loadCardAnalysis(vm.selectedCard.cardId);
}
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.loading = false;
$scope.$apply();
});
}
function selectCard(card) {
vm.selectedCard = card;
loadCardAnalysis(card.cardId);
}
function loadCardAnalysis(cardId) {
TransactionService.getCardTransactions(cardId).then(function(transactions) {
vm.selectedCardAnalysis = CardAnalyticsFactory.analyzeCardSpend(transactions);
$scope.$apply();
});
}
}
})();
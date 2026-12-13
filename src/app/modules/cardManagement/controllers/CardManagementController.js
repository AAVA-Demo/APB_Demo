(function() {
'use strict';
angular.module('cardManagementModule')
.controller('CardManagementController', ['$scope', 'CardManagementService', 'AuthService', 'TransactionServiceFactory', function($scope, CardManagementService, AuthService, TransactionServiceFactory) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.transactions = [];
vm.comparison = null;
vm.loading = true;
vm.error = null;
vm.loadCards = function() {
vm.loading = true;
vm.error = null;
CardManagementService.getAllCards().then(function(cards) {
vm.cards = cards;
if (cards.length > 0) {
vm.selectCard(cards[0]);
}
vm.loading = false;
}, function(error) {
vm.error = 'Failed to load credit cards. Please try again.';
vm.loading = false;
});
};
vm.selectCard = function(card) {
vm.selectedCard = card;
vm.loadTransactions(card.cardId);
};
vm.loadTransactions = function(cardId) {
TransactionServiceFactory.getCardTransactions({ cardId: cardId }).$promise.then(function(transactions) {
vm.transactions = transactions;
}, function(error) {
vm.transactions = [];
});
};
vm.compareSelectedCards = function() {
var selectedIds = vm.cards.filter(function(c) { return c.selected; }).map(function(c) { return c.cardId; });
if (selectedIds.length > 0) {
CardManagementService.compareCards(selectedIds).then(function(comparison) {
vm.comparison = comparison;
});
}
};
AuthService.validateSession();
vm.loadCards();
}]);
})();
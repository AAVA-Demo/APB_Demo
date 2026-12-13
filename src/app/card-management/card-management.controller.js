(function() {
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController', ['CreditCardService', 'SpendCalculationService', '$scope', '$interval', CardManagementController]);
function CardManagementController(CreditCardService, SpendCalculationService, $scope, $interval) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.selectedCardAnalysis = null;
vm.cardComparison = [];
vm.filterCriteria = {cardType: '', status: ''};
vm.loading = true;
vm.error = null;
vm.selectCard = selectCard;
vm.refreshCards = refreshCards;
vm.compareCards = compareCards;
activate();
function activate() {
loadCards();
var refreshInterval = $interval(function() {
refreshCards();
}, 60000);
$scope.$on('$destroy', function() {
$interval.cancel(refreshInterval);
});
}
function loadCards() {
vm.loading = true;
CreditCardService.getAllCards().then(function(cards) {
vm.cards = cards;
vm.loading = false;
if (cards.length > 0) {
compareCards();
}
}).catch(function(error) {
vm.error = 'Failed to load credit cards';
vm.loading = false;
});
}
function selectCard(card) {
vm.selectedCard = card;
SpendCalculationService.analyzeCardSpend(card.cardId).then(function(analysis) {
vm.selectedCardAnalysis = analysis;
}).catch(function(error) {
console.error('Failed to analyze card spend', error);
});
}
function refreshCards() {
CreditCardService.refreshCardData().then(function(cards) {
vm.cards = cards;
if (vm.selectedCard) {
var updated = cards.find(function(c) { return c.cardId === vm.selectedCard.cardId; });
if (updated) vm.selectedCard = updated;
}
}).catch(function(error) {
console.error('Failed to refresh cards', error);
});
}
function compareCards() {
SpendCalculationService.compareCardSpending(vm.cards).then(function(comparison) {
vm.cardComparison = comparison;
}).catch(function(error) {
console.error('Failed to compare cards', error);
});
}
}
})();
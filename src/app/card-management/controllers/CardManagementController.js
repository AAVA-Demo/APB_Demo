(function() {
'use strict';
angular.module('ccManagementModule').controller('CardManagementController', ['$scope', '$filter', 'CardService', 'TransactionService', function($scope, $filter, CardService, TransactionService) {
const vm = this;
vm.cards = [];
vm.spendData = {};
vm.loading = true;
vm.selectedStatus = '';
vm.loadCards = function() {
vm.loading = true;
CardService.getAllCards().then(function(cards) {
vm.cards = cards;
const promises = cards.map(function(card) {
return TransactionService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
vm.spendData[card.cardId] = analysis;
}).catch(function() {
vm.spendData[card.cardId] = {currentMonthSpend: 0, lastMonthSpend: 0, averageMonthlySpend: 0, totalSpend: 0, transactionCount: 0};
});
});
return Promise.all(promises);
}).then(function() {
vm.loading = false;
}).catch(function(error) {
console.error('Error loading cards:', error);
vm.loading = false;
});
};
vm.getFilteredCards = function() {
if (!vm.selectedStatus) {
return vm.cards;
}
return $filter('cardStatusFilter')(vm.cards, vm.selectedStatus);
};
vm.selectCard = function(cardId) {
window.location.href = '#/cards/' + cardId;
};
vm.loadCards();
}]);
})();
(function() {
'use strict';
angular.module('cardManagement').controller('CardManagementController', CardManagementController);
CardManagementController.$inject = ['creditCardDataService', 'spendAnalysisService', 'userProfileService', '$scope'];
function CardManagementController(creditCardDataService, spendAnalysisService, userProfileService, $scope) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.cardSpending = null;
vm.loading = true;
vm.error = null;
vm.compareMode = false;
vm.selectedCardsForCompare = [];
vm.selectCard = selectCard;
vm.toggleCompareMode = toggleCompareMode;
vm.addToCompare = addToCompare;
activate();
function activate() {
var userId = 'user123';
userProfileService.getUserCards(userId).then(function(cardIds) {
var promises = cardIds.map(function(cardId) {
return creditCardDataService.getCardDetails(cardId);
});
return Promise.all(promises);
}).then(function(cards) {
vm.cards = cards;
vm.loading = false;
$scope.$apply();
}).catch(function(error) {
vm.error = 'Failed to load cards';
vm.loading = false;
$scope.$apply();
});
}
function selectCard(card) {
vm.selectedCard = card;
vm.cardSpending = null;
spendAnalysisService.getCardSpending(card.cardId).then(function(spending) {
vm.cardSpending = spending;
$scope.$apply();
}).catch(function(error) {
console.error('Error loading card spending:', error);
});
}
function toggleCompareMode() {
vm.compareMode = !vm.compareMode;
if (!vm.compareMode) {
vm.selectedCardsForCompare = [];
}
}
function addToCompare(card) {
var index = vm.selectedCardsForCompare.findIndex(function(c) { return c.cardId === card.cardId; });
if (index > -1) {
vm.selectedCardsForCompare.splice(index, 1);
} else if (vm.selectedCardsForCompare.length < 3) {
vm.selectedCardsForCompare.push(card);
}
}
}
})();
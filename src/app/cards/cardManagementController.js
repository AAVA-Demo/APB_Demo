angular.module('creditCardApp').controller('CardManagementController', ['$scope', 'creditCardDataFactory', 'userProfileService', 'cardSelectionService', function($scope, creditCardDataFactory, userProfileService, cardSelectionService) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.loading = true;
vm.error = null;
vm.init = function() {
userProfileService.getUserCards().then(function(cardIds) {
creditCardDataFactory.fetchAllCards().then(function(cards) {
vm.cards = cards;
cardSelectionService.cacheCards(cards);
vm.loading = false;
if (vm.cards.length > 0) {
vm.selectCard(vm.cards[0].cardId);
}
}, function(error) {
vm.error = 'Failed to load cards';
vm.loading = false;
});
});
};
vm.selectCard = function(cardId) {
vm.selectedCard = cardSelectionService.setSelectedCard(cardId);
};
vm.isSelected = function(cardId) {
return cardSelectionService.getSelectedCardId() === cardId;
};
$scope.$on('cardSelected', function(event, card) {
vm.selectedCard = card;
});
vm.init();
}]);
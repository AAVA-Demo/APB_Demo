(function() {
'use strict';
angular.module('creditCardModule').controller('CardManagementController', ['$scope', 'UserProfileService', 'CreditCardService', function($scope, UserProfileService, CreditCardService) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.loading = true;
vm.error = null;
vm.init = function() {
UserProfileService.getUserProfile().then(function(profile) {
if (profile && profile.cardIds && profile.cardIds.length) {
CreditCardService.getCardsByIds(profile.cardIds).then(function(cards) {
vm.cards = cards;
vm.loading = false;
if (cards.length > 0) {
vm.selectCard(cards[0]);
}
}, function(err) {
vm.error = 'Failed to load card details';
vm.loading = false;
});
} else {
vm.error = 'No cards found for user';
vm.loading = false;
}
}, function(err) {
vm.error = 'Failed to load user profile';
vm.loading = false;
});
};
vm.selectCard = function(card) {
vm.selectedCard = card;
};
vm.isSelected = function(card) {
return vm.selectedCard && vm.selectedCard.cardId === card.cardId;
};
vm.init();
}]);
})();
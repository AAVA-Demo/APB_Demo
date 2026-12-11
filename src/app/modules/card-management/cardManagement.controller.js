(function() {
'use strict';
angular.module('multiCardManagement')
.controller('CardManagementController', ['$scope', 'CreditCardDataService', 'UserProfileService', 'CardNormalizerService', function($scope, CreditCardDataService, UserProfileService, CardNormalizerService) {
const vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.cardUsage = null;
vm.loading = true;
vm.error = null;
function init() {
vm.loading = true;
UserProfileService.getUserProfile()
.then(function(profile) {
if (!profile.cardIds || !profile.cardIds.length) {
vm.error = 'No cards found';
vm.loading = false;
return;
}
return CreditCardDataService.getCardsByIds(profile.cardIds)
.then(function(rawCards) {
vm.cards = CardNormalizerService.normalize(rawCards);
if (vm.cards.length > 0) {
vm.switchCard(vm.cards[0].cardId);
}
vm.loading = false;
});
})
.catch(function(error) {
vm.error = 'Failed to load cards';
vm.loading = false;
});
}
vm.switchCard = function(cardId) {
const startTime = Date.now();
vm.selectedCard = vm.cards.find(function(c) { return c.cardId === cardId; });
CreditCardDataService.getCardUsage(cardId)
.then(function(usage) {
vm.cardUsage = usage;
const elapsed = Date.now() - startTime;
if (elapsed < 500) {
$scope.$apply();
}
})
.catch(function(error) {
vm.cardUsage = null;
});
};
init();
}]);
})();
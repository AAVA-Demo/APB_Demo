(function() {
'use strict';
angular.module('creditCardApp.cardManagement').controller('CardManagementController', ['$scope', 'CardSelectionService', 'CreditCardDataFactory', 'AuthService', function($scope, CardSelectionService, CreditCardDataFactory, AuthService) {
const vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.cardSpendAnalysis = null;
vm.loading = true;
vm.error = null;
const init = function() {
AuthService.validateSession().then(function(userId) {
return CreditCardDataFactory.getUserCards(userId);
}).then(function(cards) {
vm.cards = cards;
vm.loading = false;
$scope.$apply();
}).catch(function(err) {
vm.error = 'Failed to load credit cards. Please try again.';
vm.loading = false;
$scope.$apply();
});
};
vm.selectCard = function(card) {
const startTime = Date.now();
CardSelectionService.selectCard(card.cardId);
CreditCardDataFactory.getCardSpendAnalysis(card.cardId).then(function(analysis) {
vm.selectedCard = card;
vm.cardSpendAnalysis = analysis;
const elapsed = Date.now() - startTime;
console.log('Card selection completed in', elapsed, 'ms');
$scope.$apply();
}).catch(function(err) {
console.error('Failed to load card spend analysis:', err);
$scope.$apply();
});
};
$scope.$on('cardSelected', function(event, cardId) {
console.log('Card selected event received:', cardId);
});
init();
}]);
})();
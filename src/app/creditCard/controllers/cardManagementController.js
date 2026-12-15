(function() {
'use strict';
angular.module('creditCardModule').controller('CardManagementController', ['$scope', '$stateParams', 'CardManagementService', 'CardAnalysisService', function($scope, $stateParams, CardManagementService, CardAnalysisService) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.cardAnalysis = null;
vm.cardComparison = [];
vm.loading = true;
vm.error = null;
function loadCards() {
vm.loading = true;
CardManagementService.getUserCards().then(function(cards) {
vm.cards = cards;
vm.cardComparison = CardAnalysisService.compareCards(cards);
if ($stateParams.cardId) {
vm.selectedCard = cards.find(function(c) { return c.cardId === $stateParams.cardId; });
if (vm.selectedCard) {
loadCardAnalysis($stateParams.cardId);
}
}
vm.loading = false;
$scope.$apply();
}, function(error) {
vm.error = 'Failed to load cards';
vm.loading = false;
$scope.$apply();
});
}
function loadCardAnalysis(cardId) {
CardAnalysisService.analyzeCard(cardId).then(function(analysis) {
vm.cardAnalysis = analysis;
$scope.$apply();
});
}
vm.viewCardDetails = function(cardId) {
vm.selectedCard = vm.cards.find(function(c) { return c.cardId === cardId; });
loadCardAnalysis(cardId);
};
loadCards();
}]);
})();
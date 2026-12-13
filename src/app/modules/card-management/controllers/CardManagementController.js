(function() {
'use strict';
angular.module('creditCardApp')
.controller('CardManagementController', ['$scope', 'CardManagementService', 'CardSpendAnalysisService', function($scope, CardManagementService, CardSpendAnalysisService) {
var vm = this;
vm.cards = [];
vm.metrics = [];
vm.selectedCard = null;
vm.searchText = '';
vm.loading = true;
vm.error = null;
function loadCards() {
CardManagementService.getUserCards()
.then(function(cards) {
vm.cards = cards;
vm.metrics = CardSpendAnalysisService.calculateMetrics(cards);
vm.loading = false;
vm.error = null;
})
.catch(function(error) {
vm.error = 'Failed to load credit cards. Please try again.';
vm.loading = false;
});
}
loadCards();
vm.selectCard = function(card) {
vm.selectedCard = card;
};
vm.closeDetails = function() {
vm.selectedCard = null;
};
vm.getMetricsForCard = function(cardId) {
return vm.metrics.find(function(m) { return m.cardId === cardId; });
};
}]);
})();
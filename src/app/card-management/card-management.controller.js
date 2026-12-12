(function() {
'use strict';
angular.module('creditCard.cardManagement')
.controller('CardManagementController', ['$scope', 'CardDataService', 'SpendAnalysisService', function($scope, CardDataService, SpendAnalysisService) {
var vm = this;
vm.cards = [];
vm.selectedCard = null;
vm.selectedCardAnalysis = null;
vm.loading = true;
vm.error = null;
vm.loadCards = function() {
vm.loading = true;
vm.error = null;
CardDataService.getAllCards()
.then(function(cards) {
vm.cards = cards;
vm.loading = false;
})
.catch(function(error) {
vm.error = 'Failed to load credit cards. Please try again.';
vm.loading = false;
});
};
vm.selectCard = function(card) {
vm.selectedCard = card;
vm.selectedCardAnalysis = null;
SpendAnalysisService.getCardSpendAnalysis(card.cardId)
.then(function(analysis) {
vm.selectedCardAnalysis = analysis;
})
.catch(function(error) {
vm.error = 'Failed to load spend analysis for selected card.';
});
};
vm.loadCards();
}]);
})();
(function() {
'use strict';
angular.module('ccManagementModule').controller('CardDetailsController', ['$scope', '$routeParams', 'CardService', 'TransactionService', function($scope, $routeParams, CardService, TransactionService) {
const vm = this;
vm.card = null;
vm.spendAnalysis = null;
vm.transactions = [];
vm.loading = true;
const cardId = $routeParams.cardId;
vm.loadCardDetails = function() {
vm.loading = true;
CardService.getCardById(cardId).then(function(card) {
vm.card = card;
return TransactionService.getCardSpendAnalysis(cardId);
}).then(function(analysis) {
vm.spendAnalysis = analysis;
return TransactionService.getCardTransactions(cardId);
}).then(function(transactions) {
vm.transactions = transactions;
vm.loading = false;
}).catch(function(error) {
console.error('Error loading card details:', error);
vm.loading = false;
});
};
vm.loadCardDetails();
}]);
})();
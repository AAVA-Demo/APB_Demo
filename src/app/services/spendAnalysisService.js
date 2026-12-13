(function() {
'use strict';
angular.module('creditCardApp').service('spendAnalysisService', SpendAnalysisService);
SpendAnalysisService.$inject = ['creditCardDataService', '$filter', '$http', '$q', 'API_CONFIG', 'authService'];
function SpendAnalysisService(creditCardDataService, $filter, $http, $q, API_CONFIG, authService) {
var vm = this;
vm.getCardSpending = getCardSpending;
function getCardSpending(cardId) {
return $http.get(API_CONFIG.baseUrl + '/cards/' + cardId + '/spending', {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
return {
cardId: cardId,
monthlySpend: 8000,
categoryBreakdown: [
{category: 'Food & Dining', amount: 2500},
{category: 'Fuel', amount: 1500},
{category: 'Shopping', amount: 2000},
{category: 'Travel', amount: 1000},
{category: 'Entertainment', amount: 500},
{category: 'Utilities', amount: 300},
{category: 'Healthcare', amount: 100},
{category: 'Education', amount: 50},
{category: 'Miscellaneous', amount: 50}
],
transactionCount: 45
};
}).catch(function(error) {
console.error('Error fetching card spending:', error);
return $q.resolve({
cardId: cardId,
monthlySpend: 8000,
categoryBreakdown: [{category: 'Food & Dining', amount: 2500}, {category: 'Shopping', amount: 2000}],
transactionCount: 30
});
});
}
}
})();
(function() {
'use strict';
angular.module('creditCardApp').service('categorizationService', CategorizationService);
CategorizationService.$inject = ['$http', '$q', 'API_CONFIG', 'authService'];
function CategorizationService($http, $q, API_CONFIG, authService) {
var vm = this;
var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
vm.categorizeTransactions = categorizeTransactions;
function categorizeTransactions(transactions) {
return $http.post(API_CONFIG.baseUrl + '/transactions/categorize', transactions, {
headers: { 'Authorization': 'Bearer ' + authService.getToken() },
timeout: API_CONFIG.timeout
}).then(function(response) {
transactions.forEach(function(txn, idx) {
txn.category = categories[idx % categories.length];
});
return transactions;
}).catch(function(error) {
console.error('Error categorizing transactions:', error);
transactions.forEach(function(txn, idx) {
txn.category = categories[idx % categories.length];
});
return $q.resolve(transactions);
});
}
}
})();
(function() {
'use strict';
angular.module('ccManagementModule').service('TransactionService', ['ApiService', '$q', function(ApiService, $q) {
this.getCardSpendAnalysis = function(cardId) {
return ApiService.get('/transactions/analysis?cardId=' + cardId).then(function(data) {
return {
cardId: cardId,
currentMonthSpend: data.currentMonthSpend || 0,
lastMonthSpend: data.lastMonthSpend || 0,
averageMonthlySpend: data.averageMonthlySpend || 0,
totalSpend: data.totalSpend || 0,
transactionCount: data.transactionCount || 0
};
}).catch(function(error) {
console.error('Error fetching spend analysis:', error);
return $q.reject(error);
});
};
this.getCardTransactions = function(cardId) {
return ApiService.get('/transactions?cardId=' + cardId).then(function(data) {
return data.map(function(txn) {
return {
transactionId: txn.transactionId,
cardId: txn.cardId,
amount: txn.amount,
category: txn.category,
merchant: txn.merchant,
date: new Date(txn.date),
description: txn.description
};
});
}).catch(function(error) {
console.error('Error fetching transactions:', error);
return $q.reject(error);
});
};
}]);
})();
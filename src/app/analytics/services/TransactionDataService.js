(function() {
'use strict';
angular.module('ccAnalyticsModule').service('TransactionDataService', ['ApiService', '$q', function(ApiService, $q) {
this.getTransactionsByCategory = function(category) {
return ApiService.get('/transactions?category=' + encodeURIComponent(category)).then(function(data) {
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
console.error('Error fetching transactions by category:', error);
return $q.reject(error);
});
};
this.getAllTransactions = function() {
return ApiService.get('/transactions').then(function(data) {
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
console.error('Error fetching all transactions:', error);
return $q.reject(error);
});
};
}]);
})();
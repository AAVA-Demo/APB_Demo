(function() {
'use strict';
angular.module('creditCardApp')
.service('SpendAnalysisService', ['$http', '$q', 'TransactionDataFactory', function($http, $q, TransactionDataFactory) {
this.getCardSpendAnalysis = function(cardId) {
var params = { cardId: cardId };
return TransactionDataFactory.getTransactions(params)
.then(function(transactions) {
var monthlySpend = 0;
var categoryBreakdown = {};
if (transactions && transactions.length > 0) {
transactions.forEach(function(txn) {
monthlySpend += txn.amount || 0;
var cat = txn.category || 'Miscellaneous';
if (!categoryBreakdown[cat]) {
categoryBreakdown[cat] = 0;
}
categoryBreakdown[cat] += txn.amount || 0;
});
}
return {
cardId: cardId,
monthlySpend: monthlySpend,
categoryBreakdown: categoryBreakdown,
utilizationPercentage: 0,
comparisonRank: 0
};
})
.catch(function(error) {
return $q.reject(error);
});
};
}]);
})();
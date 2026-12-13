(function() {
'use strict';
angular.module('creditCardApp.dashboard').service('kpiAggregationService', ['creditCardApiService', '$q', function(creditCardApiService, $q) {
this.getKPISummary = function() {
return creditCardApiService.fetchAllCards().then(function(cards) {
if(!cards || !Array.isArray(cards)) {
return $q.reject('Invalid card data');
}
var summary = {
monthlySpend: 0,
totalCreditLimit: 0,
availableCredit: 0,
outstandingAmount: 0,
creditUtilization: 0,
lastUpdated: new Date()
};
cards.forEach(function(card) {
summary.monthlySpend += card.currentMonthSpend || 0;
summary.totalCreditLimit += card.creditLimit || 0;
summary.availableCredit += card.availableCredit || 0;
summary.outstandingAmount += card.outstandingBalance || 0;
});
if(summary.totalCreditLimit > 0) {
summary.creditUtilization = (summary.outstandingAmount / summary.totalCreditLimit * 100).toFixed(2);
}
return summary;
}, function(error) {
return $q.reject(error);
});
};
}]);
})();
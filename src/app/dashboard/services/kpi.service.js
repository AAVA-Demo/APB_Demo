(function() {
'use strict';
angular.module('creditCardApp.dashboard').service('KPIService', ['CreditCardAPI', '$q', KPIService]);
function KPIService(CreditCardAPI, $q) {
var cache = null;
this.getDashboardKPIs = function() {
if (cache) {
return $q.resolve(cache);
}
return CreditCardAPI.fetchCreditCards().then(function(cards) {
var kpis = {
totalMonthlySpend: 0,
totalCreditLimit: 0,
totalAvailableCredit: 0,
totalOutstanding: 0,
cards: cards
};
cards.forEach(function(card) {
kpis.totalMonthlySpend += card.monthlySpend;
kpis.totalCreditLimit += card.creditLimit;
kpis.totalAvailableCredit += card.availableCredit;
kpis.totalOutstanding += card.outstandingAmount;
});
cache = kpis;
return kpis;
}).catch(function(error) {
console.error('Error fetching KPIs:', error);
throw error;
});
};
this.clearCache = function() {
cache = null;
};
}
})();
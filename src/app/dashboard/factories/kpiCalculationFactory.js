(function() {
'use strict';
angular.module('dashboard').factory('kpiCalculationFactory', function() {
return {
calculateKPIs: function(cards) {
if (!cards || !cards.length) {
return {
totalMonthlySpend: 0,
totalCreditLimit: 0,
totalAvailableCredit: 0,
totalOutstanding: 0,
cardCount: 0,
lastUpdated: new Date()
};
}
var totalMonthlySpend = 0;
var totalCreditLimit = 0;
var totalAvailableCredit = 0;
var totalOutstanding = 0;
for (var i = 0; i < cards.length; i++) {
var card = cards[i];
totalMonthlySpend += card.currentMonthSpend || 0;
totalCreditLimit += card.creditLimit || 0;
totalAvailableCredit += card.availableCredit || 0;
totalOutstanding += card.outstandingAmount || 0;
}
return {
totalMonthlySpend: totalMonthlySpend,
totalCreditLimit: totalCreditLimit,
totalAvailableCredit: totalAvailableCredit,
totalOutstanding: totalOutstanding,
cardCount: cards.length,
lastUpdated: new Date()
};
}
};
});
})();
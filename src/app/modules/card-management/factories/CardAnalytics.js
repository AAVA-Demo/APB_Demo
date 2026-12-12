(function() {
'use strict';
angular.module('cardManagement')
.factory('CardAnalytics', [function() {
return {
analyzeCard: function(card) {
if (!card) {
return null;
}
var utilizationRate = card.creditLimit > 0 ? ((card.creditLimit - card.availableCredit) / card.creditLimit * 100) : 0;
var categoryBreakdown = {
'Food & Dining': Math.round(card.monthlySpend * 0.25),
'Fuel': Math.round(card.monthlySpend * 0.15),
'Shopping': Math.round(card.monthlySpend * 0.30),
'Travel': Math.round(card.monthlySpend * 0.10),
'Entertainment': Math.round(card.monthlySpend * 0.08),
'Utilities': Math.round(card.monthlySpend * 0.07),
'Healthcare': Math.round(card.monthlySpend * 0.03),
'Education': Math.round(card.monthlySpend * 0.01),
'Miscellaneous': Math.round(card.monthlySpend * 0.01)
};
return {
cardId: card.cardId,
totalSpend: card.outstandingAmount,
monthlySpend: card.monthlySpend,
categoryBreakdown: categoryBreakdown,
utilizationRate: Math.round(utilizationRate * 100) / 100
};
}
};
}]);
})();
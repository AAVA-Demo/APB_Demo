(function() {
'use strict';
angular.module('transactionManagement')
.factory('AnalyticsFactory', ['DateUtilService', function(DateUtilService) {
return {
getCardWiseSpend: function(transactions) {
var cardMap = {};
transactions.forEach(function(txn) {
if (!cardMap[txn.cardId]) {
cardMap[txn.cardId] = {
cardId: txn.cardId,
cardName: txn.cardName,
totalSpend: 0,
transactionCount: 0
};
}
cardMap[txn.cardId].totalSpend += txn.amount;
cardMap[txn.cardId].transactionCount++;
});
return Object.keys(cardMap).map(function(key) {
return cardMap[key];
});
},
getMonthlyTrend: function(transactions) {
var monthMap = {};
transactions.forEach(function(txn) {
var monthKey = DateUtilService.getMonthKey(txn.transactionDate);
if (!monthMap[monthKey]) {
monthMap[monthKey] = {
month: monthKey,
totalSpend: 0,
cardBreakdown: {}
};
}
monthMap[monthKey].totalSpend += txn.amount;
if (!monthMap[monthKey].cardBreakdown[txn.cardId]) {
monthMap[monthKey].cardBreakdown[txn.cardId] = {
cardId: txn.cardId,
cardName: txn.cardName,
spend: 0
};
}
monthMap[monthKey].cardBreakdown[txn.cardId].spend += txn.amount;
});
var result = Object.keys(monthMap).map(function(key) {
var month = monthMap[key];
month.cardBreakdown = Object.keys(month.cardBreakdown).map(function(cardKey) {
return month.cardBreakdown[cardKey];
});
return month;
});
return result.sort(function(a, b) {
return a.month.localeCompare(b.month);
});
}
};
}]);
})();
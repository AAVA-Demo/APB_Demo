(function(){
'use strict';
angular.module('creditCardApp').service('dataAggregationService',['categoryMapperFactory',function(categoryMapperFactory){
var service=this;
service.aggregateByCategory=function(transactions){
var categoryMap={};
var totalSpend=0;
transactions.forEach(function(txn){
var category=categoryMapperFactory.mapCategory(txn.category);
if(!categoryMap[category]){
categoryMap[category]={categoryName:category,totalSpend:0,transactionCount:0,percentage:0};
}
categoryMap[category].totalSpend+=txn.amount;
categoryMap[category].transactionCount++;
totalSpend+=txn.amount;
});
var categorySummary=Object.keys(categoryMap).map(function(key){
var summary=categoryMap[key];
summary.percentage=totalSpend>0?(summary.totalSpend/totalSpend*100).toFixed(2):0;
return summary;
});
return categorySummary;
};
service.aggregateByMonth=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
if(!monthMap[txn.month]){
monthMap[txn.month]={month:txn.month,totalSpend:0,transactionCount:0};
}
monthMap[txn.month].totalSpend+=txn.amount;
monthMap[txn.month].transactionCount++;
});
var monthSummary=Object.keys(monthMap).map(function(key){
return monthMap[key];
}).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return monthSummary;
};
service.aggregateByCard=function(transactions){
var cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,totalSpend:0,transactionCount:0};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
cardMap[txn.cardId].transactionCount++;
});
var cardSummary=Object.keys(cardMap).map(function(key){
return cardMap[key];
});
return cardSummary;
};
}]);
})();
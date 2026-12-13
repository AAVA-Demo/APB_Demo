(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsProcessingService',['$q','TransactionDataFactory','CategorizationService',function($q,TransactionDataFactory,CategorizationService){
this.getAnalyticsData=function(dateRange,cardId){
var deferred=$q.defer();
var filters={};
if(cardId)filters.cardId=cardId;
if(dateRange)filters.dateRange=dateRange;
TransactionDataFactory.getTransactions(filters).then(function(transactions){
var categorized=CategorizationService.categorizeTransactions(transactions);
var categorySpends=aggregateByCategory(categorized);
var monthlyTrends=aggregateByMonth(categorized);
var cardWiseSpends=aggregateByCard(categorized);
var analyticsData={categorySpends:categorySpends,monthlyTrends:monthlyTrends,cardWiseSpends:cardWiseSpends};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
function aggregateByCategory(transactions){
var categoryMap={};
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]={categoryName:txn.category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
});
var total=transactions.reduce(function(sum,txn){return sum+txn.amount;},0);
var result=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=total>0?(cat.totalAmount/total*100):0;
return cat;
});
return result;
}
function aggregateByMonth(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:[]};
}
monthMap[monthKey].totalSpend+=txn.amount;
});
return Object.keys(monthMap).map(function(key){return monthMap[key];});
}
function aggregateByCard(transactions){
var cardMap={};
transactions.forEach(function(txn){
if(!cardMap[txn.cardId]){
cardMap[txn.cardId]={cardId:txn.cardId,cardNumber:'****'+txn.cardId.substr(-4),totalSpend:0,categoryBreakdown:[]};
}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
return Object.keys(cardMap).map(function(key){return cardMap[key];});
}
}]);
})();
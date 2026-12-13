(function(){
'use strict';
angular.module('analytics').service('analyticsService',['transactionFactory','kpiService','$q',AnalyticsService]);
function AnalyticsService(transactionFactory,kpiService,$q){
var self=this;
self.getSpendingAnalytics=function(){
var deferred=$q.defer();
$q.all([transactionFactory.fetchTransactions(),kpiService.getAggregatedMetrics()]).then(function(results){
var transactions=results[0];
var kpiData=results[1];
var analytics=self.aggregateSpendingData(transactions,kpiData);
deferred.resolve(analytics);
}).catch(function(err){
deferred.reject(err);
});
return deferred.promise;
};
self.aggregateSpendingData=function(transactions,kpiData){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categorySpending={};
var monthlyTrends={};
var cardWiseSpend={};
categories.forEach(function(cat){categorySpending[cat]=0;});
transactions.forEach(function(txn){
if(categorySpending[txn.category]!==undefined){
categorySpending[txn.category]+=txn.amount;
}else{
categorySpending['Miscellaneous']+=txn.amount;
}
var monthKey=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0,cardBreakdown:{}};
}
monthlyTrends[monthKey].totalSpend+=txn.amount;
if(!monthlyTrends[monthKey].cardBreakdown[txn.cardId]){
monthlyTrends[monthKey].cardBreakdown[txn.cardId]=0;
}
monthlyTrends[monthKey].cardBreakdown[txn.cardId]+=txn.amount;
if(!cardWiseSpend[txn.cardId]){
cardWiseSpend[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName,totalSpend:0,categories:{}};
categories.forEach(function(cat){cardWiseSpend[txn.cardId].categories[cat]=0;});
}
cardWiseSpend[txn.cardId].totalSpend+=txn.amount;
if(cardWiseSpend[txn.cardId].categories[txn.category]!==undefined){
cardWiseSpend[txn.cardId].categories[txn.category]+=txn.amount;
}else{
cardWiseSpend[txn.cardId].categories['Miscellaneous']+=txn.amount;
}
});
var totalSpend=Object.values(categorySpending).reduce(function(sum,val){return sum+val;},0);
var categoryArray=Object.keys(categorySpending).map(function(cat){
return{category:cat,amount:categorySpending[cat],percentage:totalSpend>0?(categorySpending[cat]/totalSpend*100).toFixed(2):0};
});
var monthlyArray=Object.values(monthlyTrends).sort(function(a,b){return new Date(a.month)-new Date(b.month);});
var cardArray=Object.values(cardWiseSpend);
return{categorySpending:categoryArray,monthlyTrends:monthlyArray,cardWiseSpend:cardArray,categories:categories};
};
}
})();
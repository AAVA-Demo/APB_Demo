(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionCategorizationService','$q',function(TransactionCategorizationService,$q){
var self=this;
self.processTransactions=function(transactions){
var deferred=$q.defer();
var analytics={
monthlyTrends:[],
cardWiseSpend:[],
categoryWiseSpend:[],
totalSpend:0,
period:{startDate:null,endDate:null}
};
if(!transactions||transactions.length===0){
deferred.resolve(analytics);
return deferred.promise;
}
var monthlyMap={};
var cardMap={};
var categoryMap={};
var totalSpend=0;
transactions.forEach(function(txn){
var categorized=TransactionCategorizationService.categorizeTransaction(txn);
var month=new Date(txn.transactionDate).toISOString().substring(0,7);
monthlyMap[month]=(monthlyMap[month]||0)+txn.amount;
cardMap[txn.cardId]=(cardMap[txn.cardId]||0)+txn.amount;
categoryMap[categorized]=(categoryMap[categorized]||0)+txn.amount;
totalSpend+=txn.amount;
});
for(var m in monthlyMap){
analytics.monthlyTrends.push({month:m,totalSpend:monthlyMap[m]});
}
analytics.monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
for(var c in cardMap){
analytics.cardWiseSpend.push({cardId:c,totalSpend:cardMap[c]});
}
for(var cat in categoryMap){
analytics.categoryWiseSpend.push({category:cat,totalSpend:categoryMap[cat],percentage:(categoryMap[cat]/totalSpend*100).toFixed(2)});
}
analytics.totalSpend=totalSpend;
if(transactions.length>0){
analytics.period.startDate=new Date(Math.min.apply(null,transactions.map(function(t){return new Date(t.transactionDate);})));
analytics.period.endDate=new Date(Math.max.apply(null,transactions.map(function(t){return new Date(t.transactionDate);})));
}
deferred.resolve(analytics);
return deferred.promise;
};
}]);
})();
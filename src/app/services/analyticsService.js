(function(){
'use strict';
angular.module('creditCardApp')
.service('AnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
var self=this;
self.getSpendingAnalytics=function(){
var deferred=$q.defer();
TransactionDataFactory.fetchTransactions().then(function(transactions){
var categorized=CategorizationService.categorize(transactions);
var analytics=self.aggregateData(categorized);
deferred.resolve(analytics);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.aggregateData=function(transactions){
var categorySpending={};
var monthlyTrends=[];
var monthMap={};
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
categorySpending[cat]=(categorySpending[cat]||0)+txn.amount;
var month=new Date(txn.date).toISOString().substring(0,7);
monthMap[month]=(monthMap[month]||0)+txn.amount;
});
for(var m in monthMap){
monthlyTrends.push({month:m,amount:monthMap[m]});
}
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
var totalSpend=0;
for(var c in categorySpending){totalSpend+=categorySpending[c];}
return{categorySpending:categorySpending,monthlyTrends:monthlyTrends,totalSpend:totalSpend};
};
}]);
})();
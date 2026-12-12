(function(){
'use strict';
angular.module('app.analytics').service('TrendAnalysisService',['$q','TransactionDataFactory',function($q,TransactionDataFactory){
const self=this;
let cachedData=null;
self.getMonthlyTrends=function(){
if(cachedData){
return $q.resolve(cachedData);
}
const deferred=$q.defer();
TransactionDataFactory.fetchTransactions().then(function(transactions){
const trendMap={};
transactions.forEach(function(txn){
const month=txn.date.substring(0,7);
if(!trendMap[month]){
trendMap[month]={month:month,year:parseInt(month.split('-')[0]),totalSpend:0,transactionCount:0,cardId:txn.cardId};
}
trendMap[month].totalSpend+=txn.amount;
trendMap[month].transactionCount++;
});
const trends=Object.keys(trendMap).map(function(k){return trendMap[k];}).sort(function(a,b){
return a.month<b.month?-1:1;
});
const result={trends:trends,period:'12 months',currency:'INR'};
cachedData=result;
deferred.resolve(result);
},function(err){
deferred.reject(err);
});
return deferred.promise;
};
}]);
})();
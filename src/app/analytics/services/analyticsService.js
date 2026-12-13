(function(){
'use strict';
angular.module('analytics').factory('analyticsService',['transactionDataService','$q',function(transactionDataService,$q){
const service={};
service.getSpendingAnalytics=function(userId,period){
const deferred=$q.defer();
transactionDataService.fetchTransactions(userId,period).then(function(transactions){
const monthlyMap={};
const categoryMap={};
let totalSpend=0;
transactions.forEach(function(txn){
const month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[month]){monthlyMap[month]=0;}
monthlyMap[month]+=txn.amount;
if(!categoryMap[txn.category]){categoryMap[txn.category]=0;}
categoryMap[txn.category]+=txn.amount;
totalSpend+=txn.amount;
});
const monthlyTrends=Object.keys(monthlyMap).sort().map(function(month){
return{month:month,totalSpend:monthlyMap[month]};
});
const categoryBreakdown=Object.keys(categoryMap).map(function(category){
return{category:category,amount:categoryMap[category],percentage:(categoryMap[category]/totalSpend*100).toFixed(2)};
}).sort(function(a,b){return b.amount-a.amount;});
const summary={monthlyTrends:monthlyTrends,categoryBreakdown:categoryBreakdown,totalSpend:totalSpend,period:{startDate:transactions.length>0?transactions[0].date:null,endDate:transactions.length>0?transactions[transactions.length-1].date:null}};
deferred.resolve(summary);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
return service;
}]);
})();
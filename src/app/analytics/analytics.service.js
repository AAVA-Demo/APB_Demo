(function(){
'use strict';
angular.module('creditCardAnalytics').service('AnalyticsService',AnalyticsService);
AnalyticsService.$inject=['TransactionDataFactory','$q'];
function AnalyticsService(TransactionDataFactory,$q){
var self=this;
var cachedTransactions=null;
self.getCategorySpending=function(){
var deferred=$q.defer();
self.fetchAllTransactions().then(function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(txn){
if(!categoryMap[txn.category]){
categoryMap[txn.category]=0;
}
categoryMap[txn.category]+=txn.amount;
total+=txn.amount;
});
var categoryData=Object.keys(categoryMap).map(function(cat){
return{category:cat,totalAmount:categoryMap[cat],percentage:((categoryMap[cat]/total)*100).toFixed(2)};
});
deferred.resolve(categoryData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getMonthlyTrends=function(){
var deferred=$q.defer();
self.fetchAllTransactions().then(function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount;
});
var monthlyData=Object.keys(monthMap).sort().map(function(month){
return{month:month,totalSpend:monthMap[month]};
});
deferred.resolve(monthlyData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.fetchAllTransactions=function(){
var deferred=$q.defer();
if(cachedTransactions){
deferred.resolve(cachedTransactions);
return deferred.promise;
}
TransactionDataFactory.fetchTransactions(1,100).then(function(response){
cachedTransactions=response.data;
deferred.resolve(cachedTransactions);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}
})();
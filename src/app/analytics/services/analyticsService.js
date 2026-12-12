(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['$q','TransactionFactory','SPENDING_CATEGORIES',function($q,TransactionFactory,SPENDING_CATEGORIES){
var self=this;
self.getCategorySpending=function(userId,dateRange){
var deferred=$q.defer();
TransactionFactory.getTransactions(userId,dateRange).then(function(transactions){
var categoryMap={};
SPENDING_CATEGORIES.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpend+=txn.amount;
}
});
var result=[];
for(var cat in categoryMap){
if(totalSpend>0){
categoryMap[cat].percentage=(categoryMap[cat].totalAmount/totalSpend)*100;
}
result.push(categoryMap[cat]);
}
deferred.resolve(result);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.getTransactions=function(userId,dateRange){
return TransactionFactory.getTransactions(userId,dateRange);
};
}]);
})();
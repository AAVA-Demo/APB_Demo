(function(){
'use strict';
angular.module('creditCardApp.analytics').service('AnalyticsService',['$q','TransactionDataFactory',function($q,TransactionDataFactory){
this.calculateMonthlyTrends=function(transactions){
var monthlyMap={};
transactions.forEach(function(tx){
var date=new Date(tx.transactionDate);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,totalSpend:0,transactionCount:0};
}
monthlyMap[monthKey].totalSpend+=tx.amount;
monthlyMap[monthKey].transactionCount++;
});
var trends=Object.keys(monthlyMap).sort().map(function(key){
return monthlyMap[key];
});
return trends;
};
this.calculateCategorySpend=function(transactions){
var categoryMap={};
var totalSpend=0;
transactions.forEach(function(tx){
if(!categoryMap[tx.category]){
categoryMap[tx.category]={category:tx.category,totalSpend:0,transactionCount:0};
}
categoryMap[tx.category].totalSpend+=tx.amount;
categoryMap[tx.category].transactionCount++;
totalSpend+=tx.amount;
});
var categorySpends=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=totalSpend>0?(cat.totalSpend/totalSpend*100).toFixed(2):0;
return cat;
});
return categorySpends.sort(function(a,b){return b.totalSpend-a.totalSpend;});
};
this.loadAnalyticsData=function(userId,months){
var deferred=$q.defer();
var self=this;
TransactionDataFactory.getTransactions(userId,months||12).then(function(transactions){
var monthlyTrends=self.calculateMonthlyTrends(transactions);
var categorySpend=self.calculateCategorySpend(transactions);
deferred.resolve({monthlyTrends:monthlyTrends,categorySpend:categorySpend,transactions:transactions});
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
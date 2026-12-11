(function(){
'use strict';
angular.module('analytics').service('AnalyticsService',['$http','$q','TransactionFactory','API_CONFIG',function($http,$q,TransactionFactory,API_CONFIG){
var self=this;
self.getSpendingAnalytics=function(userId,month){
var deferred=$q.defer();
TransactionFactory.getTransactions(userId,month).then(function(transactions){
var analytics=self._processAnalytics(transactions,userId,month);
deferred.resolve(analytics);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self._processAnalytics=function(transactions,userId,month){
var categoryMap={};
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
categories.forEach(function(cat){
categoryMap[cat]={category:cat,amount:0,percentage:0,transactionCount:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].amount+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
}
});
var categoryBreakdown=[];
for(var key in categoryMap){
if(categoryMap.hasOwnProperty(key)){
var catData=categoryMap[key];
catData.percentage=totalSpend>0?(catData.amount/totalSpend)*100:0;
categoryBreakdown.push(catData);
}
}
var monthlyTrend=self._calculateMonthlyTrend(transactions);
return{
userId:userId,
monthYear:month,
totalSpend:totalSpend,
categoryBreakdown:categoryBreakdown,
monthlyTrend:monthlyTrend
};
};
self._calculateMonthlyTrend=function(transactions){
var monthMap={};
transactions.forEach(function(txn){
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalAmount:0};
}
monthMap[monthKey].totalAmount+=txn.amount;
});
var trend=[];
for(var key in monthMap){
if(monthMap.hasOwnProperty(key)){
trend.push(monthMap[key]);
}
}
trend.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return trend;
};
}]);
})();
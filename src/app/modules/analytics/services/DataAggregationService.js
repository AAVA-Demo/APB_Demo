(function(){
'use strict';
angular.module('analytics').service('DataAggregationService',['ApiService','$q',function(ApiService,$q){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
this.getCategorySpending=function(dateRange){
var deferred=$q.defer();
var endpoint='/transactions';
if(dateRange&&dateRange.startDate&&dateRange.endDate){
endpoint+='?startDate='+dateRange.startDate+'&endDate='+dateRange.endDate;
}
ApiService.get(endpoint).then(function(transactions){
var categoryMap={};
var totalSpend=0;
categories.forEach(function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
if(transactions&&transactions.length>0){
transactions.forEach(function(txn){
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
totalSpend+=txn.amount;
}
});
}
var categorySpending=[];
categories.forEach(function(cat){
if(totalSpend>0){
categoryMap[cat].percentage=((categoryMap[cat].totalAmount/totalSpend)*100).toFixed(2);
}
categorySpending.push(categoryMap[cat]);
});
deferred.resolve(categorySpending);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
this.getMonthlyTrends=function(months){
var deferred=$q.defer();
ApiService.get('/transactions/monthly?months='+months).then(function(monthlyData){
deferred.resolve(monthlyData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
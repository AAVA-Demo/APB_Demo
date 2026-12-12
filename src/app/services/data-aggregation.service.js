(function(){
'use strict';
angular.module('creditCardApp').service('DataAggregationService',['TransactionDataFactory','$q',DataAggregationService]);
function DataAggregationService(TransactionDataFactory,$q){
var self=this;
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.getCategorySpending=function(){
var deferred=$q.defer();
TransactionDataFactory.fetchCategorizedTransactions().then(function(transactions){
var categoryMap={};
var totalSpending=0;
angular.forEach(CATEGORIES,function(cat){
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalAmount+=txn.amount||0;
categoryMap[cat].transactionCount++;
totalSpending+=txn.amount||0;
}
});
var categoryBreakdown=[];
angular.forEach(CATEGORIES,function(cat){
var data=categoryMap[cat];
data.percentage=totalSpending>0?(data.totalAmount/totalSpending*100):0;
categoryBreakdown.push(data);
});
var analyticsData={
categoryBreakdown:categoryBreakdown,
totalSpending:totalSpending,
dateRange:{startDate:new Date(new Date().getFullYear(),new Date().getMonth(),1),endDate:new Date()}
};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}
})();
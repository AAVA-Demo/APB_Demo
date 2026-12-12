(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['CategoryMappingService','$q',function(CategoryMappingService,$q){
var self=this;
self.analyzeByCategory=function(transactions){
var deferred=$q.defer();
var categoryMap={};
var totalSpend=0;
transactions.forEach(function(txn){
var cat=CategoryMappingService.categorize(txn);
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,totalSpend:0,transactionCount:0,percentage:0,trend:'stable'};
}
categoryMap[cat].totalSpend+=txn.amount;
categoryMap[cat].transactionCount++;
totalSpend+=txn.amount;
});
var categories=Object.values(categoryMap);
categories.forEach(function(cat){
if(totalSpend>0){
cat.percentage=((cat.totalSpend/totalSpend)*100).toFixed(2);
}
});
var breakdown={categories:categories,totalSpend:totalSpend,dateRange:{from:new Date(),to:new Date()}};
deferred.resolve(breakdown);
return deferred.promise;
};
}]);
})();
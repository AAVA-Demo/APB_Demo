(function(){
'use strict';
angular.module('categoryAnalyticsModule').service('CategoryAnalyticsService',['CategorizationEngineFactory','$http','$q',function(CategorizationEngineFactory,$http,$q){
var self=this;
self.loadCategoryData=function(dateRange){
var params={start:dateRange.startDate,end:dateRange.endDate};
return $http.get('/api/transactions',{params:params}).then(function(response){
var transactions=response.data;
var categorized=CategorizationEngineFactory.categorizeTransactions(transactions);
var categoryMap={};
categorized.forEach(function(txn){
if(!categoryMap[txn.category]){categoryMap[txn.category]={category:txn.category,totalAmount:0,percentage:0,transactionCount:0,transactions:[]};}
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount++;
categoryMap[txn.category].transactions.push(txn);
});
var totalSpend=Object.values(categoryMap).reduce(function(sum,cat){return sum+cat.totalAmount;},0);
Object.values(categoryMap).forEach(function(cat){
cat.percentage=totalSpend>0?(cat.totalAmount/totalSpend)*100:0;
});
return{categorySpends:Object.values(categoryMap),totalSpend:totalSpend,dateRange:dateRange,lastUpdated:new Date()};
},function(error){
return $q.reject(error);
});
};
}]);
})();
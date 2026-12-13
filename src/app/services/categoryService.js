(function(){
'use strict';
angular.module('creditCardApp').factory('categoryService',['$http','$q','transactionService',function($http,$q,transactionService){
function fetchCategoryBreakdown(){
var deferred=$q.defer();
transactionService.fetchTransactionHistory(12).then(function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]=0;
}
categoryMap[t.category]+=t.amount;
total+=t.amount;
});
var breakdown=Object.keys(categoryMap).map(function(cat){
return{category:cat,amount:categoryMap[cat],percentage:total>0?(categoryMap[cat]/total*100).toFixed(2):0};
});
var summary=new window.AnalyticsSummary({monthlyTrends:[],categoryBreakdown:breakdown,period:'Last 12 months'});
deferred.resolve(summary);
});
return deferred.promise;
}
return{fetchCategoryBreakdown:fetchCategoryBreakdown};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp')
.service('InsightsService',['TransactionFactory','CategoryService','$q',function(TransactionFactory,CategoryService,$q){
var self=this;
self.generateInsights=function(){
var deferred=$q.defer();
TransactionFactory.getTransactions().then(function(transactions){
var categorized=CategoryService.assignCategories(transactions);
var insights=self.analyzeData(categorized);
deferred.resolve(insights);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
self.analyzeData=function(transactions){
var categoryBreakdown={};
var monthlyTrends=[];
var monthMap={};
angular.forEach(transactions,function(txn){
var cat=txn.category||'Miscellaneous';
categoryBreakdown[cat]=(categoryBreakdown[cat]||0)+txn.amount;
var month=new Date(txn.transactionDate).toISOString().substring(0,7);
monthMap[month]=(monthMap[month]||0)+txn.amount;
});
for(var m in monthMap){
monthlyTrends.push({month:m,spend:monthMap[m]});
}
monthlyTrends.sort(function(a,b){return a.month.localeCompare(b.month);});
var topCategories=Object.keys(categoryBreakdown).sort(function(a,b){
return categoryBreakdown[b]-categoryBreakdown[a];
}).slice(0,3);
var totalSpending=0;
for(var c in categoryBreakdown){totalSpending+=categoryBreakdown[c];}
return{
categoryBreakdown:categoryBreakdown,
monthlyTrends:monthlyTrends,
topCategories:topCategories,
totalSpending:totalSpending
};
};
}]);
})();
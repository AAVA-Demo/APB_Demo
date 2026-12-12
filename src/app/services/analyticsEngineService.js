(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['CategorizationService','CATEGORIES_CONSTANT',function(CategorizationService,CATEGORIES_CONSTANT){
this.processTransactions=function(transactions){
var categoryData={};
var monthlyData={};
CATEGORIES_CONSTANT.forEach(function(cat){
categoryData[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
var totalSpend=0;
transactions.forEach(function(txn){
var category=txn.category||'Miscellaneous';
if(!categoryData[category]){
categoryData[category]={category:category,totalAmount:0,transactionCount:0,percentage:0};
}
categoryData[category].totalAmount+=txn.amount;
categoryData[category].transactionCount++;
totalSpend+=txn.amount;
var monthKey=new Date(txn.transactionDate||txn.date).toISOString().substring(0,7);
if(!monthlyData[monthKey]){
monthlyData[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthlyData[monthKey].totalSpend+=txn.amount;
if(!monthlyData[monthKey].categoryBreakdown[category]){
monthlyData[monthKey].categoryBreakdown[category]=0;
}
monthlyData[monthKey].categoryBreakdown[category]+=txn.amount;
});
for(var cat in categoryData){
if(totalSpend>0){
categoryData[cat].percentage=(categoryData[cat].totalAmount/totalSpend*100).toFixed(2);
}
}
var categoryArray=Object.keys(categoryData).map(function(key){return categoryData[key];});
var monthlyArray=Object.keys(monthlyData).map(function(key){return monthlyData[key];}).sort(function(a,b){return a.month.localeCompare(b.month);});
return{categorySpend:categoryArray,monthlyTrend:monthlyArray};
};
this.calculateInsights=function(categorizedTransactions){
return this.processTransactions(categorizedTransactions);
};
}]);
})();
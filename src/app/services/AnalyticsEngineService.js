(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',AnalyticsEngineService);
AnalyticsEngineService.$inject=['TransactionCategorizationService','DataAggregationService','$q'];
function AnalyticsEngineService(TransactionCategorizationService,DataAggregationService,$q){
const self=this;
const CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
self.getAnalyticsData=function(filters){
return TransactionCategorizationService.fetchCategorizedTransactions(filters).then(function(transactions){
const categorySpending=calculateCategorySpending(transactions);
const monthlyTrends=calculateMonthlyTrends(transactions);
const cardWiseSpend=DataAggregationService.consolidateMultiCardSpending(transactions);
return{categorySpending:categorySpending,monthlyTrends:monthlyTrends,cardWiseSpend:cardWiseSpend};
});
};
function calculateCategorySpending(transactions){
const categoryMap={};
CATEGORIES.forEach(function(cat){
categoryMap[cat]=0;
});
let totalSpend=0;
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(categoryMap.hasOwnProperty(cat)){
categoryMap[cat]+=txn.amount||0;
}else{
categoryMap['Miscellaneous']+=txn.amount||0;
}
totalSpend+=txn.amount||0;
});
return Object.keys(categoryMap).map(function(cat){
return{category:cat,totalAmount:categoryMap[cat],percentage:totalSpend>0?((categoryMap[cat]/totalSpend)*100).toFixed(2):0,transactionCount:transactions.filter(function(t){return(t.category||'Miscellaneous')===cat;}).length};
}).filter(function(item){return item.totalAmount>0;});
}
function calculateMonthlyTrends(transactions){
const monthMap={};
transactions.forEach(function(txn){
const date=new Date(txn.transactionDate);
const key=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[key]){
monthMap[key]={month:(date.getMonth()+1),year:date.getFullYear(),totalSpend:0,categoryBreakdown:{}};
}
monthMap[key].totalSpend+=txn.amount||0;
const cat=txn.category||'Miscellaneous';
if(!monthMap[key].categoryBreakdown[cat]){
monthMap[key].categoryBreakdown[cat]=0;
}
monthMap[key].categoryBreakdown[cat]+=txn.amount||0;
});
return Object.keys(monthMap).sort().map(function(key){
const month=monthMap[key];
const categoryArray=Object.keys(month.categoryBreakdown).map(function(cat){
return{category:cat,totalAmount:month.categoryBreakdown[cat],percentage:month.totalSpend>0?((month.categoryBreakdown[cat]/month.totalSpend)*100).toFixed(2):0};
});
return{month:month.month,year:month.year,totalSpend:month.totalSpend,categoryBreakdown:categoryArray};
});
}
}
})();
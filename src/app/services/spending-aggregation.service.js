(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAggregationService',['TransactionDataService','CategoryService','$q','$cacheFactory',function(TransactionDataService,CategoryService,$q,$cacheFactory){
const cache=$cacheFactory('spendingCache');
const CACHE_TTL=300000;
this.getAnalytics=function(userId,dateRange){
const cacheKey='analytics_'+userId+'_'+JSON.stringify(dateRange);
const cached=cache.get(cacheKey);
if(cached&&(Date.now()-cached.timestamp<CACHE_TTL)){
return $q.resolve(cached.data);
}
const filters={dateRange:dateRange};
return TransactionDataService.fetchTransactions(1,10000,filters).then(function(response){
const transactions=response.transactions||response;
const analytics=aggregateData(transactions,dateRange);
cache.put(cacheKey,{data:analytics,timestamp:Date.now()});
return analytics;
});
};
function aggregateData(transactions,dateRange){
const categoryMap={};
const monthMap={};
const categories=CategoryService.getCategories();
categories.forEach(function(cat){
categoryMap[cat]={category:cat,amount:0,transactionCount:0};
});
transactions.forEach(function(txn){
const cat=txn.category||'Miscellaneous';
if(!categoryMap[cat]){
categoryMap[cat]={category:cat,amount:0,transactionCount:0};
}
categoryMap[cat].amount+=txn.amount||0;
categoryMap[cat].transactionCount++;
const month=new Date(txn.date).toISOString().substring(0,7);
if(!monthMap[month]){
monthMap[month]={month:month,totalSpend:0,cardBreakdown:{}};
}
monthMap[month].totalSpend+=txn.amount||0;
if(!monthMap[month].cardBreakdown[txn.cardId]){
monthMap[month].cardBreakdown[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card',amount:0};
}
monthMap[month].cardBreakdown[txn.cardId].amount+=txn.amount||0;
});
const categorySpending=Object.keys(categoryMap).map(function(key){
return categoryMap[key];
});
const monthlyTrends=Object.keys(monthMap).map(function(key){
const month=monthMap[key];
month.cardBreakdown=Object.keys(month.cardBreakdown).map(function(cid){
return month.cardBreakdown[cid];
});
return month;
}).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{userId:userId,categorySpending:categorySpending,monthlyTrends:monthlyTrends,dateRange:dateRange};
}
}]);
})();
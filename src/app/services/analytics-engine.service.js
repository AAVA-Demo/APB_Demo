(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['TransactionDataService','$q','$cacheFactory',function(TransactionDataService,$q,$cacheFactory){
var self=this;
var cache=$cacheFactory('analyticsCache');
self.getSpendingAnalytics=function(filters){
var cacheKey='analytics_'+(filters?JSON.stringify(filters):'all');
var cached=cache.get(cacheKey);
if(cached){return $q.resolve(cached);}
return TransactionDataService.fetchTransactionHistory().then(function(transactions){
var filtered=filters?self.applyFilters(transactions,filters):transactions;
var analytics=self.aggregateData(filtered);
cache.put(cacheKey,analytics);
return analytics;
});
};
self.applyFilters=function(transactions,filters){
return transactions.filter(function(txn){
if(filters.category&&txn.category!==filters.category){return false;}
if(filters.cardId&&txn.cardId!==filters.cardId){return false;}
if(filters.startDate&&new Date(txn.transactionDate)<new Date(filters.startDate)){return false;}
if(filters.endDate&&new Date(txn.transactionDate)>new Date(filters.endDate)){return false;}
return true;
});
};
self.aggregateData=function(transactions){
var categorySpend={};
var monthlyTrend={};
var cardWiseSpend={};
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
categories.forEach(function(cat){categorySpend[cat]=0;});
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
categorySpend[cat]=(categorySpend[cat]||0)+txn.amount;
var month=new Date(txn.transactionDate).toISOString().substring(0,7);
monthlyTrend[month]=(monthlyTrend[month]||0)+txn.amount;
cardWiseSpend[txn.cardId]=(cardWiseSpend[txn.cardId]||0)+txn.amount;
});
var totalSpend=Object.values(categorySpend).reduce(function(a,b){return a+b;},0);
var categoryArray=Object.keys(categorySpend).map(function(cat){
return{category:cat,amount:categorySpend[cat],percentage:totalSpend>0?(categorySpend[cat]/totalSpend*100).toFixed(2):0};
});
var monthlyArray=Object.keys(monthlyTrend).map(function(month){
return{month:month,totalSpend:monthlyTrend[month]};
}).sort(function(a,b){return a.month.localeCompare(b.month);});
var cardArray=Object.keys(cardWiseSpend).map(function(cardId){
return{cardId:cardId,cardName:'Card '+cardId,totalSpend:cardWiseSpend[cardId]};
});
return{categorySpend:categoryArray,monthlyTrend:monthlyArray,cardWiseSpend:cardArray};
};
}]);
})();
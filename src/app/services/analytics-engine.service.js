(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['TransactionDataFactory','$q','$cacheFactory',function(TransactionDataFactory,$q,$cacheFactory){
var cache=$cacheFactory('analyticsCache');
var CACHE_TTL=600000;
this.getSpendingInsights=function(startDate,endDate){
var cacheKey='insights_'+startDate+'_'+endDate;
var cachedData=cache.get(cacheKey);
if(cachedData){
return $q.resolve(cachedData);
}
var deferred=$q.defer();
TransactionDataFactory.getTransactions(startDate,endDate).then(function(transactions){
var categoryData=aggregateByCategory(transactions);
var trendData=aggregateByMonth(transactions);
var cardData=aggregateByCard(transactions);
var insights={categoryData:categoryData,trendData:trendData,cardData:cardData};
cache.put(cacheKey,insights);
deferred.resolve(insights);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
function aggregateByCategory(transactions){
var categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
var categoryMap=new Map();
categories.forEach(function(cat){categoryMap.set(cat,{category:cat,totalAmount:0,transactionCount:0,percentage:0});});
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap.has(cat)){
var entry=categoryMap.get(cat);
entry.totalAmount+=txn.amount;
entry.transactionCount++;
total+=txn.amount;
}
});
var result=[];
categoryMap.forEach(function(value){
value.percentage=total>0?(value.totalAmount/total*100):0;
result.push(value);
});
return result;
}
function aggregateByMonth(transactions){
var monthMap=new Map();
transactions.forEach(function(txn){
var date=new Date(txn.transactionDate);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap.has(monthKey)){
monthMap.set(monthKey,{month:monthKey,totalSpend:0,transactionCount:0});
}
var entry=monthMap.get(monthKey);
entry.totalSpend+=txn.amount;
entry.transactionCount++;
});
var result=[];
monthMap.forEach(function(value){result.push(value);});
result.sort(function(a,b){return a.month.localeCompare(b.month);});
return result;
}
function aggregateByCard(transactions){
var cardMap=new Map();
transactions.forEach(function(txn){
var cardId=txn.cardId;
if(!cardMap.has(cardId)){
cardMap.set(cardId,{cardId:cardId,cardName:txn.cardName||cardId,totalSpend:0});
}
var entry=cardMap.get(cardId);
entry.totalSpend+=txn.amount;
});
var result=[];
cardMap.forEach(function(value){result.push(value);});
return result;
}
}]);
})();
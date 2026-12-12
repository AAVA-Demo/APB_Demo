(function(){
'use strict';
angular.module('spendingAnalytics')
.service('AnalyticsEngineService',['$q','TransactionFactory','DashboardFactory','$cacheFactory',function($q,TransactionFactory,DashboardFactory,$cacheFactory){
var service=this;
var cache=$cacheFactory('analyticsCache');
var CATEGORIES=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
service.getSpendingAnalytics=function(){
var cached=cache.get('analytics');
if(cached){
return $q.resolve(cached);
}
var promises={
transactions:TransactionFactory.getTransactions(),
aggregated:DashboardFactory.getAggregatedData()
};
return $q.all(promises)
.then(function(results){
var transactions=results.transactions||[];
var categorySpending=processCategorySpending(transactions);
var monthlyTrends=processMonthlyTrends(transactions);
var cardWiseSpending=processCardWiseSpending(transactions);
var analytics={
categorySpending:categorySpending,
monthlyTrends:monthlyTrends,
cardWiseSpending:cardWiseSpending
};
cache.put('analytics',analytics);
return analytics;
});
};
function processCategorySpending(transactions){
var categoryMap={};
CATEGORIES.forEach(function(cat){
categoryMap[cat]=0;
});
var total=0;
transactions.forEach(function(txn){
var cat=txn.category||'Miscellaneous';
if(categoryMap.hasOwnProperty(cat)){
categoryMap[cat]+=txn.amount||0;
}else{
categoryMap['Miscellaneous']+=txn.amount||0;
}
total+=txn.amount||0;
});
var result=[];
CATEGORIES.forEach(function(cat){
var amount=categoryMap[cat];
var percentage=total>0?(amount/total)*100:0;
result.push({category:cat,amount:amount,percentage:percentage});
});
return result;
}
function processMonthlyTrends(transactions){
var monthMap={};
transactions.forEach(function(txn){
if(!txn.date)return;
var date=new Date(txn.date);
var monthKey=date.getFullYear()+'-'+String(date.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]=0;
}
monthMap[monthKey]+=txn.amount||0;
});
var result=[];
for(var month in monthMap){
result.push({month:month,totalSpend:monthMap[month]});
}
result.sort(function(a,b){
return a.month.localeCompare(b.month);
});
return result;
}
function processCardWiseSpending(transactions){
var cardMap={};
transactions.forEach(function(txn){
var cardId=txn.cardId||'unknown';
if(!cardMap[cardId]){
cardMap[cardId]={cardId:cardId,cardName:txn.cardName||'Card '+cardId,totalSpend:0};
}
cardMap[cardId].totalSpend+=txn.amount||0;
});
var result=[];
for(var cid in cardMap){
result.push(cardMap[cid]);
}
return result;
}
}]);
})();
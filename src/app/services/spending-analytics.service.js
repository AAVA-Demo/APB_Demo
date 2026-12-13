(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAnalyticsService',['TransactionDataService','$q',function(TransactionDataService,$q){
var service=this;
service.getAnalytics=function(timeRange){
var deferred=$q.defer();
TransactionDataService.fetchTransactions(timeRange).then(function(transactions){
var analytics=service.aggregateAnalytics(transactions,timeRange);
deferred.resolve(analytics);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
service.aggregateAnalytics=function(transactions,timeRange){
var monthlyTrends=service.calculateMonthlyTrends(transactions);
var cardWiseSpend=service.calculateCardWiseSpend(transactions);
var categoryWiseSpend=service.calculateCategoryWiseSpend(transactions);
return{
monthlyTrends:monthlyTrends,
cardWiseSpend:cardWiseSpend,
categoryWiseSpend:categoryWiseSpend,
timeRange:timeRange||{}
};
};
service.calculateMonthlyTrends=function(transactions){
var monthMap={};
transactions.forEach(function(t){
var date=new Date(t.date);
var monthKey=date.getFullYear()+'-'+(date.getMonth()+1);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,cardBreakdown:[]};
}
monthMap[monthKey].totalSpend+=t.amount;
});
var trends=Object.keys(monthMap).map(function(key){return monthMap[key];});
trends.sort(function(a,b){return a.month.localeCompare(b.month);});
return trends;
};
service.calculateCardWiseSpend=function(transactions){
var cardMap={};
transactions.forEach(function(t){
if(!cardMap[t.cardId]){
cardMap[t.cardId]={cardId:t.cardId,cardName:'Card '+t.cardId,totalSpend:0};
}
cardMap[t.cardId].totalSpend+=t.amount;
});
return Object.keys(cardMap).map(function(key){return cardMap[key];});
};
service.calculateCategoryWiseSpend=function(transactions){
var categoryMap={};
var total=0;
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,amount:0};
}
categoryMap[t.category].amount+=t.amount;
total+=t.amount;
});
var categories=Object.keys(categoryMap).map(function(key){
var cat=categoryMap[key];
cat.percentage=total>0?(cat.amount/total*100).toFixed(2):0;
return cat;
});
categories.sort(function(a,b){return b.amount-a.amount;});
return categories;
};
}]);
})();
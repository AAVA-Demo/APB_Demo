(function(){
'use strict';
angular.module('app.analytics').service('AnalyticsService',['$q','TransactionService','CategoryFactory',function($q,TransactionService,CategoryFactory){
var self=this;
this.getSpendingAnalytics=function(userId){
var deferred=$q.defer();
TransactionService.getTransactions(userId).then(function(transactions){
var categorySpend={};
var monthlyTrend={};
var cardWiseSpend={};
transactions.forEach(function(txn){
if(!categorySpend[txn.category]){
categorySpend[txn.category]=0;
}
categorySpend[txn.category]+=txn.amount;
var monthKey=txn.date.getFullYear()+'-'+(txn.date.getMonth()+1);
if(!monthlyTrend[monthKey]){
monthlyTrend[monthKey]=0;
}
monthlyTrend[monthKey]+=txn.amount;
if(!cardWiseSpend[txn.cardId]){
cardWiseSpend[txn.cardId]=0;
}
cardWiseSpend[txn.cardId]+=txn.amount;
});
var totalSpend=0;
Object.keys(categorySpend).forEach(function(cat){
totalSpend+=categorySpend[cat];
});
var categoryArray=[];
Object.keys(categorySpend).forEach(function(cat){
categoryArray.push({
category:cat,
amount:categorySpend[cat],
percentage:((categorySpend[cat]/totalSpend)*100).toFixed(2)
});
});
var monthlyArray=[];
Object.keys(monthlyTrend).sort().forEach(function(month){
monthlyArray.push({
month:month,
totalSpend:monthlyTrend[month]
});
});
var cardArray=[];
Object.keys(cardWiseSpend).forEach(function(cardId){
cardArray.push({
cardId:cardId,
cardName:'Card '+cardId,
totalSpend:cardWiseSpend[cardId]
});
});
var analyticsData={
userId:userId,
categorySpend:categoryArray,
monthlyTrend:monthlyArray,
cardWiseSpend:cardArray
};
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
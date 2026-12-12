(function(){
'use strict';
angular.module('creditCardApp').service('SpendingAnalyticsService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
var self=this;
self.getAnalyticsData=function(userId,startDate,endDate){
var deferred=$q.defer();
TransactionDataFactory.getTransactions(userId,startDate,endDate).then(function(transactions){
var analyticsData={monthlyTrends:[],categoryBreakdown:[],cardWiseBreakdown:[]};
var monthlyMap={};
var categoryMap={};
var cardMap={};
transactions.forEach(function(tx){
var txDate=new Date(tx.date);
var monthKey=txDate.getFullYear()+'-'+(txDate.getMonth()+1);
if(!monthlyMap[monthKey]){
monthlyMap[monthKey]={month:monthKey,year:txDate.getFullYear(),totalSpend:0};
}
monthlyMap[monthKey].totalSpend+=tx.amount;
if(!categoryMap[tx.category]){
categoryMap[tx.category]={category:tx.category,totalSpend:0};
}
categoryMap[tx.category].totalSpend+=tx.amount;
if(!cardMap[tx.cardId]){
cardMap[tx.cardId]={cardId:tx.cardId,cardName:tx.cardId,totalSpend:0};
}
cardMap[tx.cardId].totalSpend+=tx.amount;
});
for(var month in monthlyMap){
analyticsData.monthlyTrends.push(monthlyMap[month]);
}
analyticsData.monthlyTrends.sort(function(a,b){
return new Date(a.month)-new Date(b.month);
});
var totalSpend=0;
for(var cat in categoryMap){
totalSpend+=categoryMap[cat].totalSpend;
}
for(var cat in categoryMap){
var catData=categoryMap[cat];
catData.totalSpend=Math.round(catData.totalSpend*100)/100;
catData.percentage=totalSpend>0?Math.round((catData.totalSpend/totalSpend)*10000)/100:0;
analyticsData.categoryBreakdown.push(catData);
}
for(var card in cardMap){
var cardData=cardMap[card];
cardData.totalSpend=Math.round(cardData.totalSpend*100)/100;
analyticsData.cardWiseBreakdown.push(cardData);
}
deferred.resolve(analyticsData);
},function(error){
deferred.reject(error);
});
return deferred.promise;
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp')
.service('AnalyticsEngineService',['$filter',function($filter){
var self=this;
self.processAnalytics=function(transactions,cards){
var categoryBreakdown={};
var monthlyTrends={};
var cardWiseSpend={};
transactions.forEach(function(t){
if(!categoryBreakdown[t.category]){
categoryBreakdown[t.category]={category:t.category,totalSpend:0,percentage:0,transactionCount:0};
}
categoryBreakdown[t.category].totalSpend+=t.amount;
categoryBreakdown[t.category].transactionCount++;
var monthKey=$filter('date')(t.transactionDate,'yyyy-MM');
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0};
}
monthlyTrends[monthKey].totalSpend+=t.amount;
if(!cardWiseSpend[t.cardId]){
var card=cards.find(function(c){return c.cardId===t.cardId;});
cardWiseSpend[t.cardId]={cardId:t.cardId,cardName:card?card.cardNumber:'Unknown',totalSpend:0};
}
cardWiseSpend[t.cardId].totalSpend+=t.amount;
});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryArray=Object.values(categoryBreakdown).map(function(c){
c.percentage=totalSpend>0?(c.totalSpend/totalSpend)*100:0;
return c;
});
var monthlyArray=Object.values(monthlyTrends).sort(function(a,b){
return a.month.localeCompare(b.month);
});
var cardArray=Object.values(cardWiseSpend);
return{
categoryBreakdown:categoryArray,
monthlyTrends:monthlyArray,
cardWiseSpend:cardArray,
totalSpend:totalSpend,
dateRange:{start:null,end:null}
};
};
self.computeCategoryAnalytics=function(transactions){
var categoryBreakdown={};
var monthlyTrends={};
transactions.forEach(function(t){
if(!categoryBreakdown[t.category]){
categoryBreakdown[t.category]={category:t.category,totalSpend:0,percentage:0,transactionCount:0};
}
categoryBreakdown[t.category].totalSpend+=t.amount;
categoryBreakdown[t.category].transactionCount++;
var monthKey=$filter('date')(t.transactionDate,'yyyy-MM');
if(!monthlyTrends[monthKey]){
monthlyTrends[monthKey]={month:monthKey,totalSpend:0};
}
monthlyTrends[monthKey].totalSpend+=t.amount;
});
var totalSpend=transactions.reduce(function(sum,t){return sum+t.amount;},0);
var categoryArray=Object.values(categoryBreakdown).map(function(c){
c.percentage=totalSpend>0?(c.totalSpend/totalSpend)*100:0;
return c;
});
var monthlyArray=Object.values(monthlyTrends).sort(function(a,b){
return a.month.localeCompare(b.month);
});
return{
categoryBreakdown:categoryArray,
monthlyTrends:monthlyArray,
totalSpend:totalSpend
};
};
}]);
})();
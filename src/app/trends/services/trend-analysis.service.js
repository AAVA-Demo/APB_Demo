(function(){
'use strict';
angular.module('trendsModule').service('TrendAnalysisService',['DataAggregationFactory','$q',function(DataAggregationFactory,$q){
var self=this;
self.analyzeTrends=function(transactions){
var monthlyMap={};
var cardMap={};
transactions.forEach(function(txn){
var month=new Date(txn.date).toISOString().substring(0,7);
if(!monthlyMap[month]){monthlyMap[month]={month:month,totalSpend:0,cardBreakdown:[]};}
monthlyMap[month].totalSpend+=txn.amount;
if(!cardMap[txn.cardId]){cardMap[txn.cardId]={cardId:txn.cardId,cardName:txn.cardName||'Card '+txn.cardId,totalSpend:0,monthlyData:[],averageMonthlySpend:0};}
cardMap[txn.cardId].totalSpend+=txn.amount;
});
var monthlySpends=Object.values(monthlyMap);
var cardWiseSpends=Object.values(cardMap).map(function(card){
var monthCount=monthlySpends.length||1;
card.averageMonthlySpend=card.totalSpend/monthCount;
return card;
});
var totalPeriodSpend=monthlySpends.reduce(function(sum,m){return sum+m.totalSpend;},0);
return{monthlySpends:monthlySpends,cardWiseSpends:cardWiseSpends,totalPeriodSpend:totalPeriodSpend};
};
}]);
})();
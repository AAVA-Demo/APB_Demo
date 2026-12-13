(function(){
'use strict';
angular.module('app.multicard').service('CardComparisonService',CardComparisonService);
CardComparisonService.$inject=[];
function CardComparisonService(){
this.analyzeCardSpending=function(cards){
var metrics=[];
angular.forEach(cards,function(card){
var utilizationRate=card.creditLimit>0?(card.outstandingBalance/card.creditLimit)*100:0;
var trend='stable';
if(card.monthlyTrend&&card.monthlyTrend.length>=2){
var lastMonth=card.monthlyTrend[card.monthlyTrend.length-1].spend;
var prevMonth=card.monthlyTrend[card.monthlyTrend.length-2].spend;
if(lastMonth>prevMonth*1.1)trend='up';
else if(lastMonth<prevMonth*0.9)trend='down';}
metrics.push({cardId:card.cardId,monthlySpend:card.monthlySpend||0,utilizationRate:utilizationRate.toFixed(2),trendDirection:trend});});
return metrics;};
}
})();
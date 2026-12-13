(function(){
'use strict';
angular.module('creditCardApp').factory('CardAnalysisFactory',['$q',function($q){
return{
analyzeCard:function(card){
if(!card){
return $q.reject('Invalid card data');
}
var currentMonthSpend=card.monthlySpend||0;
var previousMonthSpend=currentMonthSpend*0.85;
var spendTrend='stable';
if(currentMonthSpend>previousMonthSpend*1.1){
spendTrend='increasing';
}else if(currentMonthSpend<previousMonthSpend*0.9){
spendTrend='decreasing';
}
var utilizationRate=card.totalCreditLimit>0?(card.currentBalance/card.totalCreditLimit)*100:0;
var categoryBreakdown=[
{category:'Food & Dining',amount:currentMonthSpend*0.3},
{category:'Fuel',amount:currentMonthSpend*0.15},
{category:'Shopping',amount:currentMonthSpend*0.25},
{category:'Entertainment',amount:currentMonthSpend*0.1},
{category:'Utilities',amount:currentMonthSpend*0.1},
{category:'Miscellaneous',amount:currentMonthSpend*0.1}
];
var analysis={
cardId:card.cardId,
currentMonthSpend:currentMonthSpend,
previousMonthSpend:previousMonthSpend,
spendTrend:spendTrend,
categoryBreakdown:categoryBreakdown,
utilizationRate:utilizationRate
};
return $q.resolve(analysis);
}
};
}]);
})();
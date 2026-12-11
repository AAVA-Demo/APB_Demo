(function(){
'use strict';
angular.module('cardManagement').service('CardAnalyticsService',[function(){
const self=this;
self.calculateMetrics=function(cards){
return cards.map(function(card){
const utilization=((card.outstandingBalance/card.creditLimit)*100).toFixed(2);
const spendPercentage=((card.monthlySpend/card.creditLimit)*100).toFixed(2);
return angular.extend({},card,{utilizationPercentage:parseFloat(utilization),spendPercentage:parseFloat(spendPercentage)});
});
};
self.getCardSpendSummary=function(cardId,transactions){
const currentMonth=new Date().getMonth();
const currentYear=new Date().getFullYear();
const cardTransactions=transactions.filter(function(t){return t.cardId===cardId;});
const currentMonthSpend=cardTransactions.filter(function(t){
const tDate=new Date(t.date);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
}).reduce(function(sum,t){return sum+t.amount;},0);
const lastMonthSpend=cardTransactions.filter(function(t){
const tDate=new Date(t.date);
const lastMonth=currentMonth===0?11:currentMonth-1;
const lastYear=currentMonth===0?currentYear-1:currentYear;
return tDate.getMonth()===lastMonth&&tDate.getFullYear()===lastYear;
}).reduce(function(sum,t){return sum+t.amount;},0);
const ytdSpend=cardTransactions.filter(function(t){
return new Date(t.date).getFullYear()===currentYear;
}).reduce(function(sum,t){return sum+t.amount;},0);
return{cardId:cardId,currentMonthSpend:currentMonthSpend,lastMonthSpend:lastMonthSpend,yearToDateSpend:ytdSpend,transactionCount:cardTransactions.length};
};
}]);
})();
(function(){
'use strict';
angular.module('creditCardApp').service('spendAnalysisService',['$q',function($q){
this.getCardSpendSummary=function(cardId,transactions){
if(!transactions||transactions.length===0){
return{cardId:cardId,currentMonthSpend:0,lastMonthSpend:0,monthlyTrend:[],utilizationPercentage:0};
}
const now=new Date();
const currentMonth=now.getMonth();
const currentYear=now.getFullYear();
const cardTransactions=transactions.filter(t=>t.cardId===cardId);
const currentMonthSpend=cardTransactions.filter(t=>{
const tDate=new Date(t.transactionDate);
return tDate.getMonth()===currentMonth&&tDate.getFullYear()===currentYear;
}).reduce((sum,t)=>sum+t.amount,0);
const lastMonth=currentMonth===0?11:currentMonth-1;
const lastMonthYear=currentMonth===0?currentYear-1:currentYear;
const lastMonthSpend=cardTransactions.filter(t=>{
const tDate=new Date(t.transactionDate);
return tDate.getMonth()===lastMonth&&tDate.getFullYear()===lastMonthYear;
}).reduce((sum,t)=>sum+t.amount,0);
const monthlyTrend=this.calculateMonthlyTrend(cardTransactions);
return{cardId:cardId,currentMonthSpend:currentMonthSpend,lastMonthSpend:lastMonthSpend,monthlyTrend:monthlyTrend,utilizationPercentage:0};
};
this.calculateMonthlyTrend=function(transactions){
const monthMap={};
transactions.forEach(t=>{
const tDate=new Date(t.transactionDate);
const key=tDate.getFullYear()+'-'+(tDate.getMonth()+1);
if(!monthMap[key])monthMap[key]=0;
monthMap[key]+=t.amount;
});
const trend=Object.keys(monthMap).sort().map(key=>{
const parts=key.split('-');
const monthNames=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
return{month:monthNames[parseInt(parts[1])-1]+' '+parts[0],spend:monthMap[key]};
});
return trend.slice(-6);
};
}]);
})();
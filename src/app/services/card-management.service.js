(function(){
'use strict';
angular.module('creditCardApp').service('CardManagementService',[function(){
const self=this;
self.analyzeCardSpending=function(cardId,transactions){
if(!transactions||!Array.isArray(transactions))return null;
const monthlyTrend=[];
const categoryBreakdown=[];
const monthMap=new Map();
const categoryMap=new Map();
transactions.forEach(txn=>{const month=new Date(txn.date).toISOString().substr(0,7);monthMap.set(month,(monthMap.get(month)||0)+txn.amount);categoryMap.set(txn.category,(categoryMap.get(txn.category)||0)+txn.amount);});
monthMap.forEach((amount,month)=>monthlyTrend.push({month:month,amount:amount}));
categoryMap.forEach((amount,category)=>categoryBreakdown.push({category:category,amount:amount}));
const totalSpend=transactions.reduce((sum,txn)=>sum+txn.amount,0);
const utilizationRate=totalSpend>0?totalSpend:0;
return{cardId:cardId,monthlyTrend:monthlyTrend,categoryBreakdown:categoryBreakdown,utilizationRate:utilizationRate,comparisonScore:0};
};
self.compareCards=function(allCardAnalyses){
if(!allCardAnalyses||!Array.isArray(allCardAnalyses))return null;
const cards=allCardAnalyses.map(analysis=>{const totalSpend=analysis.monthlyTrend.reduce((sum,m)=>sum+m.amount,0);return{cardId:analysis.cardId,monthlySpend:totalSpend,utilizationRate:analysis.utilizationRate};});
let mostUsedCard=null,leastUsedCard=null,maxSpend=0,minSpend=Infinity;
cards.forEach(card=>{if(card.monthlySpend>maxSpend){maxSpend=card.monthlySpend;mostUsedCard=card.cardId;}
if(card.monthlySpend<minSpend){minSpend=card.monthlySpend;leastUsedCard=card.cardId;}});
return{cards:cards,mostUsedCard:mostUsedCard,leastUsedCard:leastUsedCard,recommendations:['Optimize card usage based on rewards','Consider consolidating low-usage cards']};
};
}]);
})();
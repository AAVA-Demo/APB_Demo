(function(){
'use strict';
angular.module('creditCardApp')
.factory('CategoryFactory',[function(){
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
function categorize(transactions){
const categorySpending={};
categories.forEach(cat=>categorySpending[cat]=0);
transactions.forEach(t=>{
if(categorySpending.hasOwnProperty(t.category))categorySpending[t.category]+=t.amount;
});
const monthlyMap={};
transactions.forEach(t=>{
const month=new Date(t.date).toLocaleString('default',{month:'short',year:'numeric'});
if(!monthlyMap[month])monthlyMap[month]=0;
monthlyMap[month]+=t.amount;
});
const monthlyTrend=Object.keys(monthlyMap).map(month=>({month:month,spend:monthlyMap[month]}));
const totalSpend=transactions.reduce((sum,t)=>sum+t.amount,0);
return{categorySpending:categorySpending,monthlyTrend:monthlyTrend,totalSpend:totalSpend,transactionCount:transactions.length,timeRange:{startDate:transactions.length>0?new Date(Math.min(...transactions.map(t=>new Date(t.date)))):null,endDate:transactions.length>0?new Date(Math.max(...transactions.map(t=>new Date(t.date)))):null}};
}
return{categorize:categorize};
}]);
})();
(function(){
'use strict';
angular.module('creditCard.analytics').factory('AnalyticsEngineFactory',AnalyticsEngineFactory);
function AnalyticsEngineFactory(){
return{
aggregateByCategory:function(transactions,categories){
const categoryMap={};
categories.forEach(cat=>{
categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};
});
transactions.forEach(txn=>{
if(categoryMap[txn.category]){
categoryMap[txn.category].totalAmount+=txn.amount;
categoryMap[txn.category].transactionCount+=1;
}
});
const totalSpend=transactions.reduce((sum,txn)=>sum+txn.amount,0);
const result=[];
categories.forEach(cat=>{
const data=categoryMap[cat];
data.percentage=totalSpend>0?((data.totalAmount/totalSpend)*100).toFixed(2):0;
result.push(data);
});
return result.sort((a,b)=>b.totalAmount-a.totalAmount);
},
calculateMonthlyTrends:function(transactions){
const monthMap={};
transactions.forEach(txn=>{
const txnDate=new Date(txn.date);
const monthKey=txnDate.getFullYear()+'-'+String(txnDate.getMonth()+1).padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=txn.amount;
if(!monthMap[monthKey].categoryBreakdown[txn.category]){
monthMap[monthKey].categoryBreakdown[txn.category]=0;
}
monthMap[monthKey].categoryBreakdown[txn.category]+=txn.amount;
});
const trends=Object.keys(monthMap).map(key=>{
const categoryArray=Object.keys(monthMap[key].categoryBreakdown).map(cat=>{
return{category:cat,totalAmount:monthMap[key].categoryBreakdown[cat]};
});
return{month:monthMap[key].month,totalSpend:monthMap[key].totalSpend,categoryBreakdown:categoryArray};
});
return trends.sort((a,b)=>a.month.localeCompare(b.month));
}
};
}
})();
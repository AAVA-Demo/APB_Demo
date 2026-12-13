(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsEngineService',['CategoryClassificationService',function(CategoryClassificationService){
this.aggregateByCategory=function(transactions){
const categoryMap=new Map();
transactions.forEach(t=>{
const cat=t.category||'Miscellaneous';
if(!categoryMap.has(cat))categoryMap.set(cat,{category:cat,amount:0,count:0});
const entry=categoryMap.get(cat);
entry.amount+=t.amount;
entry.count++;
});
const total=transactions.reduce((sum,t)=>sum+t.amount,0);
const result=[];
categoryMap.forEach(v=>{
result.push({category:v.category,amount:v.amount,percentage:total>0?(v.amount/total*100).toFixed(2):0,transactionCount:v.count});
});
return result;
};
this.aggregateByMonth=function(transactions){
const monthMap=new Map();
transactions.forEach(t=>{
const d=new Date(t.date);
const month=d.getFullYear()+'-'+(d.getMonth()+1).toString().padStart(2,'0');
if(!monthMap.has(month))monthMap.set(month,0);
monthMap.set(month,monthMap.get(month)+t.amount);
});
const result=[];
monthMap.forEach((total,month)=>{
result.push({month:month,total:total});
});
return result.sort((a,b)=>a.month.localeCompare(b.month));
};
this.analyzeSpendingPatterns=function(transactions){
return{categoryBreakdown:this.aggregateByCategory(transactions),monthlyTrends:this.aggregateByMonth(transactions)};
};
this.computeInsights=function(transactions){
const categoryBreakdown=this.aggregateByCategory(transactions);
const monthlyTrends=this.aggregateByMonth(transactions);
const totalSpend=transactions.reduce((sum,t)=>sum+t.amount,0);
return{categoryBreakdown:categoryBreakdown,monthlyTrends:monthlyTrends,totalSpend:totalSpend,transactionCount:transactions.length,period:{startDate:new Date(),endDate:new Date()}};
};
}]);
})();
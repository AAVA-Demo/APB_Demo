(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionDataFactory','$q',function(TransactionDataFactory,$q){
this.aggregateSpendingData=function(transactions){
const categorySpending=this.calculateCategorySpending(transactions);
const monthlyTrends=this.calculateMonthlyTrends(transactions);
const cardWiseSpending=this.calculateCardWiseSpending(transactions);
return{categorySpending,monthlyTrends,cardWiseSpending};
};
this.calculateCategorySpending=function(transactions){
const categoryMap={};
const totalSpend=transactions.reduce((sum,t)=>sum+t.amount,0);
transactions.forEach(t=>{
if(!categoryMap[t.category]){categoryMap[t.category]={category:t.category,amount:0,transactionCount:0};}
categoryMap[t.category].amount+=t.amount;
categoryMap[t.category].transactionCount++;
});
return Object.values(categoryMap).map(cat=>({
...cat,
percentage:totalSpend>0?((cat.amount/totalSpend)*100).toFixed(2):0
}));
};
this.calculateMonthlyTrends=function(transactions){
const monthMap={};
transactions.forEach(t=>{
const date=new Date(t.date);
const monthKey=`${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
if(!monthMap[monthKey]){monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};}
monthMap[monthKey].totalSpend+=t.amount;
if(!monthMap[monthKey].categoryBreakdown[t.category]){monthMap[monthKey].categoryBreakdown[t.category]=0;}
monthMap[monthKey].categoryBreakdown[t.category]+=t.amount;
});
return Object.values(monthMap).sort((a,b)=>a.month.localeCompare(b.month));
};
this.calculateCardWiseSpending=function(transactions){
const cardMap={};
transactions.forEach(t=>{
if(!cardMap[t.cardId]){cardMap[t.cardId]={cardId:t.cardId,cardName:t.cardName,totalSpend:0,categoryBreakdown:{}};}
cardMap[t.cardId].totalSpend+=t.amount;
if(!cardMap[t.cardId].categoryBreakdown[t.category]){cardMap[t.cardId].categoryBreakdown[t.category]=0;}
cardMap[t.cardId].categoryBreakdown[t.category]+=t.amount;
});
return Object.values(cardMap);
};
this.filterData=function(analytics,filterType,filterValue){
if(filterType==='category'){
return{
categorySpending:analytics.categorySpending.filter(c=>c.category===filterValue),
monthlyTrends:analytics.monthlyTrends,
cardWiseSpending:analytics.cardWiseSpending
};
}
return analytics;
};
}]);
})();
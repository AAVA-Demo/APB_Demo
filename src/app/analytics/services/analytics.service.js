(function(){
'use strict';
angular.module('analyticsModule').service('AnalyticsService',['$q','TransactionDataFactory','CategorizationService',function($q,TransactionDataFactory,CategorizationService){
this.getSpendingAnalytics=function(dateRange,cardId){
return TransactionDataFactory.fetchTransactions(dateRange,cardId).then(function(transactions){
const categorizedTransactions=CategorizationService.categorizeTransactions(transactions);
const categorySummary=aggregateByCategory(categorizedTransactions);
const monthlyTrends=aggregateByMonth(categorizedTransactions);
const cardWiseSpend=aggregateByCard(categorizedTransactions);
const totalSpend=categorizedTransactions.reduce((sum,t)=>sum+t.amount,0);
return{
dateRange:dateRange,
totalSpend:totalSpend,
categorySummary:categorySummary,
monthlyTrends:monthlyTrends,
cardWiseSpend:cardWiseSpend
};
});
};
function aggregateByCategory(transactions){
const categoryMap={};
transactions.forEach(function(t){
if(!categoryMap[t.category]){
categoryMap[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
categoryMap[t.category].totalAmount+=t.amount;
categoryMap[t.category].transactionCount++;
});
const totalAmount=Object.values(categoryMap).reduce((sum,c)=>sum+c.totalAmount,0);
return Object.values(categoryMap).map(function(c){
return{
category:c.category,
totalAmount:c.totalAmount,
transactionCount:c.transactionCount,
percentage:totalAmount>0?(c.totalAmount/totalAmount*100).toFixed(2):0
};
});
}
function aggregateByMonth(transactions){
const monthMap={};
transactions.forEach(function(t){
const monthKey=new Date(t.transactionDate).toISOString().substring(0,7);
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=t.amount;
if(!monthMap[monthKey].categoryBreakdown[t.category]){
monthMap[monthKey].categoryBreakdown[t.category]={category:t.category,totalAmount:0,transactionCount:0};
}
monthMap[monthKey].categoryBreakdown[t.category].totalAmount+=t.amount;
monthMap[monthKey].categoryBreakdown[t.category].transactionCount++;
});
return Object.values(monthMap).map(function(m){
return{
month:m.month,
totalSpend:m.totalSpend,
categoryBreakdown:Object.values(m.categoryBreakdown)
};
}).sort((a,b)=>a.month.localeCompare(b.month));
}
function aggregateByCard(transactions){
const cardMap={};
transactions.forEach(function(t){
if(!cardMap[t.cardId]){
cardMap[t.cardId]={cardId:t.cardId,amount:0};
}
cardMap[t.cardId].amount+=t.amount;
});
return Object.values(cardMap);
}
}]);
})();
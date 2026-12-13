(function(){
'use strict';
angular.module('creditCardApp').service('AnalyticsService',['TransactionDataFactory','CategorizationService','$q',function(TransactionDataFactory,CategorizationService,$q){
const self=this;
self.getSpendingAnalytics=function(params){
params=params||{months:12};
return TransactionDataFactory.fetchCategorizedTransactions(params).then(function(transactions){
const categorySpending=self.aggregateByCategory(transactions);
const monthlyTrends=self.aggregateByMonth(transactions);
const totalSpend=transactions.reduce(function(sum,t){return sum+(t.amount||0);},0);
return{
categorySpending:categorySpending,
monthlyTrends:monthlyTrends,
totalSpend:totalSpend,
dateRange:{startDate:self.getStartDate(params),endDate:new Date()}
};
}).catch(function(error){
return $q.reject(error);
});
};
self.aggregateByCategory=function(transactions){
const categoryMap={};
const categories=['Food & Dining','Fuel','Shopping','Travel','Entertainment','Utilities','Healthcare','Education','Miscellaneous'];
categories.forEach(function(cat){categoryMap[cat]={category:cat,totalAmount:0,transactionCount:0,percentage:0};});
transactions.forEach(function(t){
const cat=t.category||'Miscellaneous';
if(categoryMap[cat]){
categoryMap[cat].totalAmount+=t.amount||0;
categoryMap[cat].transactionCount++;
}
});
const total=transactions.reduce(function(sum,t){return sum+(t.amount||0);},0);
Object.keys(categoryMap).forEach(function(cat){
categoryMap[cat].percentage=total>0?(categoryMap[cat].totalAmount/total*100):0;
});
return Object.values(categoryMap);
};
self.aggregateByMonth=function(transactions){
const monthMap={};
transactions.forEach(function(t){
const date=new Date(t.transactionDate);
const monthKey=date.getFullYear()+'-'+(date.getMonth()+1).toString().padStart(2,'0');
if(!monthMap[monthKey]){
monthMap[monthKey]={month:monthKey,totalSpend:0,categoryBreakdown:{}};
}
monthMap[monthKey].totalSpend+=t.amount||0;
const cat=t.category||'Miscellaneous';
monthMap[monthKey].categoryBreakdown[cat]=(monthMap[monthKey].categoryBreakdown[cat]||0)+(t.amount||0);
});
return Object.values(monthMap).sort(function(a,b){return a.month.localeCompare(b.month);});
};
self.getStartDate=function(params){
if(params.startDate)return new Date(params.startDate);
const date=new Date();
date.setMonth(date.getMonth()-(params.months||12));
return date;
};
}]);
})();
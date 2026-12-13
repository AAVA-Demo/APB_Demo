(function(){
'use strict';
angular.module('spendingAnalytics').service('AnalyticsService',['TransactionFactory','CategoryFactory','DataAggregationService','$q',function(TransactionFactory,CategoryFactory,DataAggregationService,$q){
this.getSpendingAnalytics=function(startDate,endDate){
const promises={
transactions:TransactionFactory.getTransactions(startDate,endDate),
categories:CategoryFactory.getCategories()
};
return $q.all(promises).then(function(results){
const transactions=results.transactions||[];
const categorySpend=DataAggregationService.aggregateByCategory(transactions);
const monthlyTrend=DataAggregationService.aggregateByMonth(transactions);
return{
categoryChart:transformToCategoryChart(categorySpend),
trendChart:transformToTrendChart(monthlyTrend)
};
});
};
this.getFilteredData=function(category){
return TransactionFactory.getTransactions('2024-01','2024-12').then(function(transactions){
const filtered=transactions.filter(function(t){return t.category===category;});
const monthlyTrend=DataAggregationService.aggregateByMonth(filtered);
return transformToTrendChart(monthlyTrend);
});
};
function transformToCategoryChart(categorySpend){
const labels=categorySpend.map(function(c){return c.category;});
const data=categorySpend.map(function(c){return c.totalSpend;});
const colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
return{
labels:labels,
datasets:[{
label:'Spending by Category',
data:data,
backgroundColor:colors,
borderColor:'#fff',
borderWidth:2
}]
};
}
function transformToTrendChart(monthlyTrend){
const labels=monthlyTrend.map(function(m){return m.month;});
const data=monthlyTrend.map(function(m){return m.totalSpend;});
return{
labels:labels,
datasets:[{
label:'Monthly Spending Trend',
data:data,
backgroundColor:'rgba(54,162,235,0.2)',
borderColor:'rgba(54,162,235,1)',
borderWidth:2,
fill:true
}]
};
}
}]);
})();
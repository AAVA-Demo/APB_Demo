(function(){
'use strict';
angular.module('analyticsModule').controller('analyticsController',['$scope','dataAggregationService','transactionDataFactory',function($scope,dataAggregationService,transactionDataFactory){
const vm=this;
vm.categoryData=null;
vm.monthlyData=null;
vm.cardData=null;
vm.loading=true;
vm.error=null;
const categoryColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
function prepareCategoryChart(categorySpending){
const labels=categorySpending.map(function(c){return c.category;});
const data=categorySpending.map(function(c){return c.totalAmount;});
return{labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:categoryColors}]};
}
function prepareMonthlyChart(monthlyTrend){
const labels=monthlyTrend.map(function(m){return m.month+' '+m.year;});
const data=monthlyTrend.map(function(m){return m.totalSpend;});
return{labels:labels,datasets:[{label:'Monthly Spend Trend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]};
}
function prepareCardChart(cardSpending){
const labels=cardSpending.map(function(c){return c.cardName;});
const data=cardSpending.map(function(c){return c.totalSpend;});
return{labels:labels,datasets:[{label:'Card-wise Spending',data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF']}]};
}
function init(){
transactionDataFactory.fetchTransactions().then(function(transactions){
const categorySpending=dataAggregationService.aggregateByCategory(transactions);
const monthlyTrend=dataAggregationService.aggregateByMonth(transactions);
const cardSpending=dataAggregationService.aggregateByCard(transactions);
vm.categoryData=prepareCategoryChart(categorySpending);
vm.monthlyData=prepareMonthlyChart(monthlyTrend);
vm.cardData=prepareCardChart(cardSpending);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
init();
}]);
})();
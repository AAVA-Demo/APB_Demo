(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['$scope','transactionService','analyticsService',function($scope,transactionService,analyticsService){
const vm=this;
vm.loading=true;
vm.error=null;
vm.categoryData=[];
vm.monthlyData=[];
vm.cardData=[];
vm.categoryChartData=null;
vm.monthlyChartData=null;
vm.cardChartData=null;
transactionService.getAllTransactions().then(function(transactions){
vm.categoryData=analyticsService.aggregateByCategory(transactions);
vm.monthlyData=analyticsService.aggregateByMonth(transactions);
vm.cardData=analyticsService.aggregateByCard(transactions);
vm.categoryChartData={
labels:vm.categoryData.map(c=>c.category),
datasets:[{label:'Spending by Category',data:vm.categoryData.map(c=>c.totalAmount),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
};
vm.monthlyChartData={
labels:vm.monthlyData.map(m=>m.month),
datasets:[{label:'Monthly Spend Trend',data:vm.monthlyData.map(m=>m.totalSpend),borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]
};
vm.cardChartData={
labels:vm.cardData.map(c=>c.cardName),
datasets:[{label:'Card-wise Spending',data:vm.cardData.map(c=>c.totalSpend),backgroundColor:['#FF6384','#36A2EB','#FFCE56']}]
};
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}]);
})();
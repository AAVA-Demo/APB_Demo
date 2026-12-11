(function(){
'use strict';
angular.module('spendingAnalytics').controller('AnalyticsController',['$scope','AnalyticsApiService','TransactionDataService',function($scope,AnalyticsApiService,TransactionDataService){
var vm=this;
vm.analyticsData=null;
vm.loading=true;
vm.error=null;
vm.selectedCategory=null;
vm.categoryTransactions=[];
vm.chartConfigs={};
vm.loadAnalytics=function(){
vm.loading=true;
vm.error=null;
AnalyticsApiService.getAnalytics('12months').then(function(data){
vm.analyticsData=data;
vm.setupCharts();
vm.loading=false;
},function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
};
vm.setupCharts=function(){
vm.chartConfigs.categoryWise={type:'pie',data:{labels:vm.analyticsData.categoryWiseSpend.map(function(c){return c.category;}),datasets:[{data:vm.analyticsData.categoryWiseSpend.map(function(c){return c.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=vm.analyticsData.categoryWiseSpend[index].category;
vm.drillDownCategory(category);
$scope.$apply();
}
}}};
vm.chartConfigs.monthlyTrend={type:'line',data:{labels:vm.analyticsData.monthlyTrend.map(function(m){return m.month;}),datasets:[{label:'Monthly Spend',data:vm.analyticsData.monthlyTrend.map(function(m){return m.amount;}),borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
vm.chartConfigs.cardWise={type:'bar',data:{labels:vm.analyticsData.cardWiseSpend.map(function(c){return c.cardName;}),datasets:[{label:'Card-wise Spend',data:vm.analyticsData.cardWiseSpend.map(function(c){return c.amount;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56']}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}};
};
vm.drillDownCategory=function(category){
vm.selectedCategory=category;
TransactionDataService.getTransactionsByCategory(category).then(function(transactions){
vm.categoryTransactions=transactions;
});
};
vm.closeDrillDown=function(){
vm.selectedCategory=null;
vm.categoryTransactions=[];
};
vm.loadAnalytics();
}]);
})();
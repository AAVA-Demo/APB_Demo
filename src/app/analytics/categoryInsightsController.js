(function(){
'use strict';
angular.module('creditCardApp').controller('CategoryInsightsController',['$scope','AnalyticsService','TransactionDataService','CategorizationService',function($scope,AnalyticsService,TransactionDataService,CategorizationService){
var vm=this;
vm.categoryInsights=[];
vm.cardWiseSpend=[];
vm.monthlyTrends=[];
vm.loading=true;
TransactionDataService.getTransactions({categorized:true}).then(function(data){
var validated=CategorizationService.validateCategories(data);
vm.categoryInsights=AnalyticsService.computeCategoryInsights(validated);
vm.cardWiseSpend=AnalyticsService.computeCardWiseSpend(validated);
vm.monthlyTrends=AnalyticsService.computeMonthlyTrends(validated);
vm.loading=false;
vm.renderCharts();
},function(err){
vm.loading=false;
vm.error='Failed to load analytics data';
});
vm.renderCharts=function(){
if(vm.categoryInsights.length>0){
var ctx=document.getElementById('categoryPieChart');
if(ctx){
new Chart(ctx,{
type:'pie',
data:{
labels:vm.categoryInsights.map(function(c){return c.category;}),
datasets:[{data:vm.categoryInsights.map(function(c){return c.totalSpend;}),backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]
},
options:{responsive:true}
});
}
}
if(vm.monthlyTrends.length>0){
var ctx2=document.getElementById('monthlyTrendChart');
if(ctx2){
new Chart(ctx2,{
type:'line',
data:{
labels:vm.monthlyTrends.map(function(m){return m.month;}),
datasets:[{label:'Monthly Spend',data:vm.monthlyTrends.map(function(m){return m.totalSpend;}),borderColor:'#36A2EB',fill:false}]
},
options:{responsive:true}
});
}
}
};
}]);
})();
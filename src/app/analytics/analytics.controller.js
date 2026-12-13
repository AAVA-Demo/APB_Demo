(function(){
'use strict';
angular.module('creditCardApp')
.controller('AnalyticsController',['$scope','TransactionDataService','AnalyticsEngineService','CreditCardDataService','TransactionCategorizationFactory',function($scope,TransactionDataService,AnalyticsEngineService,CreditCardDataService,TransactionCategorizationFactory){
var vm=this;
vm.analytics=null;
vm.loading=true;
vm.error=null;
vm.filters={startDate:null,endDate:null,cardId:null,category:null};
vm.categories=TransactionCategorizationFactory.getCategories();
vm.cards=[];
function loadAnalytics(){
vm.loading=true;
vm.error=null;
var filterParams={};
if(vm.filters.startDate)filterParams.startDate=new Date(vm.filters.startDate);
if(vm.filters.endDate)filterParams.endDate=new Date(vm.filters.endDate);
if(vm.filters.cardId)filterParams.cardId=vm.filters.cardId;
if(vm.filters.category)filterParams.category=vm.filters.category;
TransactionDataService.getTransactions(filterParams).then(function(transactions){
var categorized=TransactionCategorizationFactory.categorizeTransactions(transactions);
return CreditCardDataService.getAllCards('user123').then(function(cards){
vm.cards=cards;
return AnalyticsEngineService.processAnalytics(categorized,cards);
});
}).then(function(analytics){
vm.analytics=analytics;
vm.loading=false;
renderCharts();
}).catch(function(err){
vm.error='Failed to load analytics. Please try again.';
vm.loading=false;
});
}
vm.applyFilters=function(){
loadAnalytics();
};
vm.resetFilters=function(){
vm.filters={startDate:null,endDate:null,cardId:null,category:null};
loadAnalytics();
};
function renderCharts(){
if(!vm.analytics)return;
var categoryCtx=document.getElementById('categoryChart');
if(categoryCtx&&vm.categoryChart){
vm.categoryChart.destroy();
}
if(categoryCtx){
vm.categoryChart=new Chart(categoryCtx,{
type:'pie',
data:{
labels:vm.analytics.categoryBreakdown.map(function(c){return c.category;}),
datasets:[{
data:vm.analytics.categoryBreakdown.map(function(c){return c.totalSpend;}),
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}
var trendCtx=document.getElementById('trendChart');
if(trendCtx&&vm.trendChart){
vm.trendChart.destroy();
}
if(trendCtx){
vm.trendChart=new Chart(trendCtx,{
type:'line',
data:{
labels:vm.analytics.monthlyTrends.map(function(m){return m.month;}),
datasets:[{
label:'Monthly Spend',
data:vm.analytics.monthlyTrends.map(function(m){return m.totalSpend;}),
borderColor:'#36A2EB',
fill:false
}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}
var cardCtx=document.getElementById('cardChart');
if(cardCtx&&vm.cardChart){
vm.cardChart.destroy();
}
if(cardCtx){
vm.cardChart=new Chart(cardCtx,{
type:'bar',
data:{
labels:vm.analytics.cardWiseSpend.map(function(c){return c.cardName;}),
datasets:[{
label:'Card-wise Spend',
data:vm.analytics.cardWiseSpend.map(function(c){return c.totalSpend;}),
backgroundColor:'#4BC0C0'
}]
},
options:{responsive:true,maintainAspectRatio:false}
});
}
}
$scope.$on('$destroy',function(){
if(vm.categoryChart)vm.categoryChart.destroy();
if(vm.trendChart)vm.trendChart.destroy();
if(vm.cardChart)vm.cardChart.destroy();
});
loadAnalytics();
}]);
})();
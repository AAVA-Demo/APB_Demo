(function(){
'use strict';
angular.module('analyticsModule').controller('analyticsController',['$scope','spendingAnalyticsService','cardPortfolioService',function($scope,spendingAnalyticsService,cardPortfolioService){
var vm=this;
vm.spendingSummary={};
vm.cards=[];
vm.loading=true;
vm.error=null;
vm.categoryChartData=null;
vm.trendChartData=null;
vm.cardWiseChartData=null;
function loadAnalytics(){
spendingAnalyticsService.getSummary().then(function(summary){
vm.spendingSummary=summary;
prepareCategoryChart(summary.categoryBreakdown);
prepareMonthlyTrendChart(summary.monthlyTrend);
return cardPortfolioService.getCards();
}).then(function(portfolio){
vm.cards=portfolio.cards||[];
prepareCardWiseChart(vm.spendingSummary.cardWiseSpend,vm.cards);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
function prepareCategoryChart(categoryBreakdown){
var labels=[];
var data=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
for(var category in categoryBreakdown){
labels.push(category);
data.push(categoryBreakdown[category]);
}
vm.categoryChartData={
labels:labels,
datasets:[{
label:'Spending by Category',
data:data,
backgroundColor:colors
}]
};
}
function prepareMonthlyTrendChart(monthlyTrend){
var labels=monthlyTrend.map(function(item){return item.month;});
var data=monthlyTrend.map(function(item){return item.totalSpend;});
vm.trendChartData={
labels:labels,
datasets:[{
label:'Monthly Spend Trend',
data:data,
borderColor:'#36A2EB',
backgroundColor:'rgba(54,162,235,0.2)',
fill:true
}]
};
}
function prepareCardWiseChart(cardWiseSpend,cards){
var labels=[];
var data=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF'];
cardWiseSpend.forEach(function(item){
var card=cards.find(function(c){return c.cardId===item.cardId;});
if(card){
labels.push(card.cardType+' '+card.cardNumber.slice(-4));
data.push(item.totalSpend);
}
});
vm.cardWiseChartData={
labels:labels,
datasets:[{
label:'Card-wise Spending',
data:data,
backgroundColor:colors
}]
};
}
function init(){
loadAnalytics();
}
init();
}]);
})();
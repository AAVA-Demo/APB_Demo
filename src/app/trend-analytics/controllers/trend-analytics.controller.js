(function(){
'use strict';
angular.module('trendAnalyticsModule').controller('TrendAnalyticsController',['$scope','TrendAnalyticsService','CreditCardDataFactory','$filter',function($scope,TrendAnalyticsService,CreditCardDataFactory,$filter){
var vm=this;
vm.trendData=[];
vm.cards=[];
vm.filters={startMonth:getMonthString(-11),endMonth:getMonthString(0),selectedCardIds:[]};
vm.loading=true;
vm.error=null;
vm.chartData=null;
function getMonthString(offset){
var d=new Date();
d.setMonth(d.getMonth()+offset);
var year=d.getFullYear();
var month=('0'+(d.getMonth()+1)).slice(-2);
return year+'-'+month;
}
function loadTrendData(){
vm.loading=true;
CreditCardDataFactory.fetchAllCreditCards().then(function(cards){
vm.cards=cards;
return TrendAnalyticsService.getMonthlyTrends(vm.filters);
}).then(function(trends){
vm.trendData=trends;
prepareChartData(trends);
vm.loading=false;
}).catch(function(error){
vm.error='Failed to load trend data';
vm.loading=false;
console.error('Trend analytics error:',error);
});
}
function prepareChartData(trends){
var monthSet=new Set();
trends.forEach(function(card){
card.monthlyTrends.forEach(function(t){monthSet.add(t.month);});
});
var months=Array.from(monthSet).sort();
var datasets=trends.map(function(card,idx){
var colors=['#667eea','#764ba2','#f093fb','#4facfe','#43e97b'];
var data=months.map(function(month){
var trend=card.monthlyTrends.find(function(t){return t.month===month;});
return trend?trend.totalSpend:0;
});
return{label:card.cardName,data:data,borderColor:colors[idx%colors.length],backgroundColor:colors[idx%colors.length]+'33',fill:false};
});
vm.chartData={labels:months,datasets:datasets};
}
vm.updateFilters=function(){
loadTrendData();
};
vm.toggleCard=function(cardId){
var idx=vm.filters.selectedCardIds.indexOf(cardId);
if(idx>-1){
vm.filters.selectedCardIds.splice(idx,1);
}else{
vm.filters.selectedCardIds.push(cardId);
}
loadTrendData();
};
vm.isCardSelected=function(cardId){
return vm.filters.selectedCardIds.indexOf(cardId)>-1;
};
loadTrendData();
}]);
})();
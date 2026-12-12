(function(){
'use strict';
angular.module('analyticsModule').controller('AnalyticsController',['AnalyticsService','AuthService','$scope',function(AnalyticsService,AuthService,$scope){
const vm=this;
vm.categoryData=[];
vm.monthlyData=[];
vm.cardData=[];
vm.loading=true;
vm.error=null;
vm.categoryChartConfig={};
vm.monthlyChartConfig={};
vm.cardChartConfig={};
function init(){
const user=AuthService.getCurrentUser();
loadAnalytics(user.userId);
}
function loadAnalytics(userId){
vm.loading=true;
AnalyticsService.getCategorySpend(userId)
.then(function(data){
vm.categoryData=data;
vm.categoryChartConfig=buildCategoryChart(data);
return AnalyticsService.getMonthlyTrends(userId);
})
.then(function(data){
vm.monthlyData=data;
vm.monthlyChartConfig=buildMonthlyChart(data);
return AnalyticsService.getCardWiseSpend(userId);
})
.then(function(data){
vm.cardData=data;
vm.cardChartConfig=buildCardChart(data);
vm.loading=false;
})
.catch(function(error){
vm.error='Failed to load analytics data';
vm.loading=false;
});
}
function buildCategoryChart(data){
return{
type:'pie',
data:{
labels:data.map(function(d){return d.category;}),
datasets:[{
data:data.map(function(d){return d.totalAmount;}),
backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']
}]
},
options:{responsive:true,title:{display:true,text:'Category-wise Spending'}}
};
}
function buildMonthlyChart(data){
return{
type:'line',
data:{
labels:data.map(function(d){return d.month;}),
datasets:[{
label:'Monthly Spend',
data:data.map(function(d){return d.totalSpend;}),
borderColor:'#36A2EB',
fill:false
}]
},
options:{responsive:true,title:{display:true,text:'Monthly Spend Trends'}}
};
}
function buildCardChart(data){
return{
type:'bar',
data:{
labels:data.map(function(d){return d.cardName;}),
datasets:[{
label:'Card-wise Spend',
data:data.map(function(d){return d.totalSpend;}),
backgroundColor:'#4BC0C0'
}]
},
options:{responsive:true,title:{display:true,text:'Card-wise Spend Analysis'}}
};
}
init();
}]);
})();
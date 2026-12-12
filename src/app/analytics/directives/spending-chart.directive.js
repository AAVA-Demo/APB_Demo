(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',[function(){
return{
restrict:'E',
scope:{data:'=',type:'@'},
template:'<canvas id="{{chartId}}"></canvas>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('data',function(newData){
if(newData){
if(chart){
chart.destroy();
}
setTimeout(function(){
ctx=document.getElementById(scope.chartId);
if(ctx){
if(scope.type==='category'){
renderCategoryChart(newData,ctx);
}else if(scope.type==='monthly'){
renderMonthlyChart(newData,ctx);
}
}
},100);
}
});
function renderCategoryChart(data,ctx){
var labels=data.map(function(item){return item.category;});
var values=data.map(function(item){return item.totalSpent;});
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:values,backgroundColor:colors}]},options:{responsive:true,maintainAspectRatio:true}});
}
function renderMonthlyChart(data,ctx){
var labels=data.map(function(item){return item.month;});
var values=data.map(function(item){return item.totalSpent;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spending',data:values,borderColor:'#007bff',backgroundColor:'rgba(0,123,255,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();
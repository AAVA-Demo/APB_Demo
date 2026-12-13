(function(){
'use strict';
angular.module('creditCard.analytics').directive('spendingChart',['AnalyticsProcessingService',function(AnalyticsProcessingService){
return{
restrict:'E',
scope:{chartType:'@',data:'=',onClick:'&'},
template:'<div class="chart-container"><canvas id="{{chartId}}" class="chart"></canvas></div>',
link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('data',function(newData){
if(newData){
setTimeout(function(){
ctx=document.getElementById(scope.chartId);
if(ctx){
ctx=ctx.getContext('2d');
if(scope.chartType==='category'){
var labels=newData.categorySpending.map(function(c){return c.category;});
var dataValues=newData.categorySpending.map(function(c){return c.totalSpend;});
var colors=newData.categorySpending.map(function(c){return c.color;});
chart=new Chart(ctx,{
type:'bar',
data:{
labels:labels,
datasets:[{label:'Spending by Category',data:dataValues,backgroundColor:colors}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]},
onClick:function(evt,item){
if(item.length>0){
var index=item[0]._index;
var category=labels[index];
scope.onClick({category:category});
scope.$apply();
}
}
}
});
}else if(scope.chartType==='trend'){
var trendLabels=newData.monthlyTrends.map(function(m){return m.month;});
var trendData=newData.monthlyTrends.map(function(m){return m.totalSpend;});
chart=new Chart(ctx,{
type:'line',
data:{
labels:trendLabels,
datasets:[{label:'Monthly Spend Trend',data:trendData,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]
},
options:{
responsive:true,
maintainAspectRatio:false,
scales:{yAxes:[{ticks:{beginAtZero:true}}]}
}
});
}
}
},100);
}
});
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();
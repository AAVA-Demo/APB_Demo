(function(){
'use strict';
angular.module('spendingAnalytics').directive('chartDirective',['$timeout',function($timeout){
return{
restrict:'E',
scope:{chartData:'=',chartType:'@',chartTitle:'@'},
template:'<div><h4>{{chartTitle}}</h4><canvas id="{{canvasId}}" width="400" height="200"></canvas></div>',
link:function(scope,element,attrs){
scope.canvasId='chart-'+Math.random().toString(36).substr(2,9);
var chart=null;
scope.$watch('chartData',function(newData){
if(newData&&newData.length>0){
$timeout(function(){
var ctx=document.getElementById(scope.canvasId);
if(!ctx)return;
if(chart){
chart.destroy();
}
var labels=[];
var data=[];
var backgroundColor=[];
var colors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
if(scope.chartType==='category'){
newData.forEach(function(item,index){
labels.push(item.category);
data.push(item.totalAmount);
backgroundColor.push(colors[index%colors.length]);
});
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:backgroundColor}]},options:{responsive:true,plugins:{legend:{position:'bottom'}}}});
}else if(scope.chartType==='monthly'){
newData.forEach(function(item){
labels.push(item.month);
data.push(item.totalSpend);
});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,scales:{y:{beginAtZero:true}}}});
}else if(scope.chartType==='card'){
newData.forEach(function(item,index){
labels.push(item.cardName);
data.push(item.totalSpend);
backgroundColor.push(colors[index%colors.length]);
});
chart=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Card-wise Spend',data:data,backgroundColor:backgroundColor}]},options:{responsive:true,scales:{y:{beginAtZero:true}}}});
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
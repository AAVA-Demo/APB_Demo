(function(){
'use strict';
angular.module('analytics').directive('chartDirective',[function(){
return{restrict:'A',scope:{chartData:'=',chartType:'@'},link:function(scope,element,attrs){
var chart=null;
function renderChart(){
if(chart){
chart.destroy();
}
var ctx=element[0].getContext('2d');
if(scope.chartType==='pie'){
var labels=scope.chartData.map(function(d){return d.category;});
var data=scope.chartData.map(function(d){return d.totalAmount;});
var backgroundColors=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
chart=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:backgroundColors}]},options:{responsive:true,maintainAspectRatio:false}});
}else if(scope.chartType==='line'){
var labels=scope.chartData.map(function(d){return d.month;});
var data=scope.chartData.map(function(d){return d.totalSpend;});
chart=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true}}]}}});
}
}
scope.$watch('chartData',function(newVal){
if(newVal&&newVal.length>0){
renderChart();
}
},true);
scope.$on('$destroy',function(){
if(chart){
chart.destroy();
}
});
}
};
}]);
})();
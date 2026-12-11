(function(){
'use strict';
angular.module('analytics.module').directive('spendingChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},link:function(scope,element){
var canvas=document.createElement('canvas');
element.append(canvas);
var ctx=canvas.getContext('2d');
var chartInstance=null;
function renderChart(){
if(chartInstance){chartInstance.destroy();}
if(!scope.chartData||scope.chartData.length===0){return;}
if(scope.chartType==='category'){
var labels=scope.chartData.map(function(d){return d.category;});
var data=scope.chartData.map(function(d){return d.totalAmount;});
chartInstance=new Chart(ctx,{type:'pie',data:{labels:labels,datasets:[{data:data,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:true}});
}else if(scope.chartType==='trend'){
var labels=scope.chartData.map(function(d){return d.month;});
var data=scope.chartData.map(function(d){return d.totalSpend;});
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#36A2EB',backgroundColor:'rgba(54,162,235,0.2)',fill:true}]},options:{responsive:true,maintainAspectRatio:true,scales:{y:{beginAtZero:true}}}});
}
}
scope.$watch('chartData',function(newVal){
if(newVal){renderChart();}
},true);
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}]);
})();
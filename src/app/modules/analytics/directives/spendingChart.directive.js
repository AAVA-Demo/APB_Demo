(function(){
'use strict';
angular.module('analytics.module').directive('spendingChart',['$timeout',function($timeout){
return{restrict:'E',scope:{chartData:'=',chartType:'@'},template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',link:function(scope,element){
scope.chartId='chart_'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
scope.$watch('chartData',function(newData){
if(!newData||!newData.length){return;}
$timeout(function(){
const canvas=document.getElementById(scope.chartId);
if(!canvas){return;}
const ctx=canvas.getContext('2d');
if(chartInstance){chartInstance.destroy();}
let labels,data;
if(scope.chartType==='line'){
labels=newData.map(function(d){return d.month;});
data=newData.map(function(d){return d.totalAmount;});
chartInstance=new Chart(ctx,{type:'line',data:{labels:labels,datasets:[{label:'Monthly Spend',data:data,borderColor:'#4caf50',backgroundColor:'rgba(76,175,80,0.1)',fill:true}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '$'+value.toFixed(0);}}}]}}});
}else if(scope.chartType==='bar'){
labels=newData.map(function(d){return d.categoryName;});
data=newData.map(function(d){return d.amount;});
chartInstance=new Chart(ctx,{type:'bar',data:{labels:labels,datasets:[{label:'Spending by Category',data:data,backgroundColor:'#2196f3'}]},options:{responsive:true,maintainAspectRatio:false,scales:{yAxes:[{ticks:{beginAtZero:true,callback:function(value){return '$'+value.toFixed(0);}}}]},onClick:function(evt,item){
if(item.length>0){
const index=item[0]._index;
const category=labels[index];
alert('Drill-down for category: '+category);
}}}});
}
},100);
});
scope.$on('$destroy',function(){
if(chartInstance){chartInstance.destroy();}
});
}};
}]);
})();
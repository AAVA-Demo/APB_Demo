(function(){
'use strict';
angular.module('analyticsModule').directive('spendingChart',function(){
return{restrict:'E',scope:{data:'=',type:'@'},template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',link:function(scope,element){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
var ctx=null;
var chart=null;
scope.$watch('data',function(newData){
if(!newData||newData.length===0)return;
setTimeout(function(){
ctx=document.getElementById(scope.chartId);
if(!ctx)return;
if(chart){chart.destroy();}
var labels=newData.map(function(d){return d.categoryName||d.month;});
var values=newData.map(function(d){return d.totalAmount||d.totalSpend;});
var chartType=scope.type||'pie';
chart=new Chart(ctx,{type:chartType,data:{labels:labels,datasets:[{label:'Spending',data:values,backgroundColor:['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0']}]},options:{responsive:true,maintainAspectRatio:false}});
},100);
});
scope.$on('$destroy',function(){
if(chart){chart.destroy();}
});
}};
});
})();
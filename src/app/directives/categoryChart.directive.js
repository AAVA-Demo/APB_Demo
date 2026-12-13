(function(){
'use strict';
angular.module('creditCardApp').directive('categoryChart',[function(){
return{restrict:'E',scope:{chartData:'=',chartType:'@',onClick:'=?'},template:'<div class="chart-container"><canvas id="{{chartId}}"></canvas></div>',link:function(scope,element,attrs){
scope.chartId='chart-'+Math.random().toString(36).substr(2,9);
let chartInstance=null;
const renderChart=function(){
if(!scope.chartData||scope.chartData.length===0)return;
const canvas=document.getElementById(scope.chartId);
if(!canvas)return;
const ctx=canvas.getContext('2d');
if(chartInstance){
chartInstance.destroy();
}
let labels,data,backgroundColor;
if(scope.chartType==='pie'){
labels=scope.chartData.map(function(d){return d.category;});
data=scope.chartData.map(function(d){return d.totalAmount;});
backgroundColor=['#FF6384','#36A2EB','#FFCE56','#4BC0C0','#9966FF','#FF9F40','#FF6384','#C9CBCF','#4BC0C0'];
}else{
labels=scope.chartData.map(function(d){return d.month+' '+d.year;});
data=scope.chartData.map(function(d){return d.totalSpend;});
backgroundColor='rgba(54,162,235,0.2)';
}
chartInstance=new Chart(ctx,{type:scope.chartType||'bar',data:{labels:labels,datasets:[{label:scope.chartType==='pie'?'Spending by Category':'Monthly Spend',data:data,backgroundColor:backgroundColor,borderColor:scope.chartType==='line'?'rgba(54,162,235,1)':'rgba(54,162,235,1)',borderWidth:1}]},options:{responsive:true,maintainAspectRatio:false,onClick:function(evt,item){
if(scope.onClick&&item.length>0){
const index=item[0]._index;
const category=labels[index];
scope.onClick(category);
scope.$apply();
}
}}});
};
scope.$watch('chartData',function(newVal){
if(newVal){
setTimeout(renderChart,100);
}
},true);
scope.$on('$destroy',function(){
if(chartInstance){
chartInstance.destroy();
}
});
}};
}]);
})();